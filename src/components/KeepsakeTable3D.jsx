import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createEnvelopeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 340;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#f8eed9';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle crimson river band along lower third matching SwanLotusEnvelope
  ctx.fillStyle = '#7d1b20';
  ctx.fillRect(0, 224, canvas.width, 116);

  ctx.strokeStyle = 'rgba(223, 177, 66, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 236);
  ctx.lineTo(canvas.width, 236);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(125, 36, 36, 0.24)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(256, 178);
  ctx.lineTo(512, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.lineTo(192, 165);
  ctx.moveTo(512, 340);
  ctx.lineTo(320, 165);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 246, 222, 0.86)';
  ctx.font = '500 16px "Instrument Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('DEC 11, 2026', 256, 268);

  ctx.fillStyle = '#fff9eb';
  ctx.font = '500 40px "Caveat", Georgia, serif';
  ctx.fillText('For Boka', 256, 308);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export default function KeepsakeTable3D({
  onSelectKeepsake,
  onHoverChange,
  onContextLost,
  onReady,
}) {
  const containerRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);
  const callbacksRef = useRef({
    onSelectKeepsake,
    onHoverChange,
    onContextLost,
    onReady,
  });
  callbacksRef.current = {
    onSelectKeepsake,
    onHoverChange,
    onContextLost,
    onReady,
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'default',
      });
    } catch {
      callbacksRef.current.onContextLost?.();
      return undefined;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(
      container.clientWidth || 560,
      container.clientHeight || 480,
      false
    );
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    container.appendChild(renderer.domElement);

    const handleLost = (e) => {
      e.preventDefault();
      callbacksRef.current.onContextLost?.();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleLost, false);

    const scene = new THREE.Scene();

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 480;
    const camera = new THREE.PerspectiveCamera(31, width / height, 0.1, 40);
    camera.position.set(0, 7.25, 5.25);
    camera.lookAt(0, 0, 0.08);

    const hemiLight = new THREE.HemisphereLight(0xfffdf7, 0xe8dfd0, 1.15);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff6e5, 1.65);
    sunLight.position.set(-4.2, 7.5, 3.8);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 18;
    sunLight.shadow.camera.left = -4.5;
    sunLight.shadow.camera.right = 4.5;
    sunLight.shadow.camera.top = 4.5;
    sunLight.shadow.camera.bottom = -4.5;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const deskGeo = new THREE.PlaneGeometry(16, 12);
    const deskMat = new THREE.ShadowMaterial({ opacity: 0.16 });
    const deskMesh = new THREE.Mesh(deskGeo, deskMat);
    deskMesh.rotation.x = -Math.PI / 2;
    deskMesh.position.y = -0.01;
    deskMesh.receiveShadow = true;
    scene.add(deskMesh);

    const disposables = [];
    const interactiveGroups = [];
    let pendingTextures = 0;
    let readyNotified = false;
    let rafId = 0;
    let isVisible = true;
    let settledFrames = 0;
    let scheduleRender = () => {};

    const markReadyOnceLoaded = () => {
      if (readyNotified) return;
      readyNotified = true;
      callbacksRef.current.onReady?.();
    };

    const loadingManager = new THREE.LoadingManager(
      () => {
        markReadyOnceLoaded();
        scheduleRender();
      },
      undefined,
      () => {
        markReadyOnceLoaded();
        scheduleRender();
      }
    );

    const loader = new THREE.TextureLoader(loadingManager);

    function loadPhotoTexture(url) {
      pendingTextures += 1;
      const tex = loader.load(
        url,
        () => {
          pendingTextures = Math.max(0, pendingTextures - 1);
          scheduleRender();
        },
        undefined,
        () => {
          pendingTextures = Math.max(0, pendingTextures - 1);
          scheduleRender();
        }
      );
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      disposables.push(tex);
      return tex;
    }

    function addInteractiveObject({
      id,
      chapterId,
      label,
      position,
      rotationY,
      build,
    }) {
      const group = new THREE.Group();
      group.position.set(position[0], position[1], position[2]);
      group.rotation.y = rotationY;
      group.userData = {
        id,
        chapterId,
        label,
        baseY: position[1],
        currentY: position[1],
        baseRotZ: 0,
      };
      build(group);
      scene.add(group);
      interactiveGroups.push(group);
      return group;
    }

    // 1. Preserved Sunflower under translucent resin/glass prism
    addInteractiveObject({
      id: 'sunflower',
      chapterId: 'things-you-made-for-me',
      label: 'The first flower',
      position: [-1.32, 0.08, -0.34],
      rotationY: 0.07,
      build: (group) => {
        const w = 1.24;
        const h = 2.18;
        const backingGeo = new THREE.BoxGeometry(w, 0.04, h);
        const backingMat = new THREE.MeshStandardMaterial({
          color: 0xf9f6ee,
          roughness: 0.85,
        });
        const backing = new THREE.Mesh(backingGeo, backingMat);
        backing.castShadow = true;
        backing.receiveShadow = true;
        group.add(backing);

        const photoGeo = new THREE.PlaneGeometry(w - 0.08, h - 0.08);
        const photoMat = new THREE.MeshStandardMaterial({
          map: loadPhotoTexture('/assets/personal/preserved-sunflower.webp'),
          roughness: 0.32,
          metalness: 0.02,
        });
        const photo = new THREE.Mesh(photoGeo, photoMat);
        photo.rotation.x = -Math.PI / 2;
        photo.position.y = 0.022;
        group.add(photo);

        const glassGeo = new THREE.BoxGeometry(w + 0.02, 0.1, h + 0.02);
        const glassMat = new THREE.MeshPhysicalMaterial({
          color: 0xf4f9fc,
          transparent: true,
          opacity: 0.24,
          roughness: 0.07,
          metalness: 0.04,
          clearcoat: 1.0,
          clearcoatRoughness: 0.05,
          reflectivity: 0.9,
        });
        const glass = new THREE.Mesh(glassGeo, glassMat);
        glass.position.y = 0.065;
        group.add(glass);

        disposables.push(
          backingGeo,
          backingMat,
          photoGeo,
          photoMat,
          glassGeo,
          glassMat
        );
      },
    });

    // 2. Framed Starry Night painting
    addInteractiveObject({
      id: 'starry',
      chapterId: 'things-we-made',
      label: 'Starry Night',
      position: [0.92, 0.07, -0.82],
      rotationY: -0.05,
      build: (group) => {
        const outerW = 2.08;
        const outerH = 1.62;
        const frameGeo = new THREE.BoxGeometry(outerW, 0.08, outerH);
        const frameMat = new THREE.MeshStandardMaterial({
          color: 0x4b3c30,
          roughness: 0.72,
        });
        const frame = new THREE.Mesh(frameGeo, frameMat);
        frame.castShadow = true;
        frame.receiveShadow = true;
        group.add(frame);

        const matGeo = new THREE.BoxGeometry(outerW - 0.14, 0.084, outerH - 0.14);
        const matMat = new THREE.MeshStandardMaterial({
          color: 0xfbf8f0,
          roughness: 0.9,
        });
        const mat = new THREE.Mesh(matGeo, matMat);
        group.add(mat);

        const artGeo = new THREE.PlaneGeometry(outerW - 0.34, outerH - 0.34);
        const artMat = new THREE.MeshStandardMaterial({
          map: loadPhotoTexture('/assets/personal/starry-night-painting.jpg'),
          roughness: 0.55,
        });
        const art = new THREE.Mesh(artGeo, artMat);
        art.rotation.x = -Math.PI / 2;
        art.position.y = 0.044;
        group.add(art);

        disposables.push(frameGeo, frameMat, matGeo, matMat, artGeo, artMat);
      },
    });

    // 3. Lotus popup card
    addInteractiveObject({
      id: 'lotus',
      chapterId: 'things-you-made-for-me',
      label: 'Sept 28 pond card',
      position: [0.16, 0.06, 0.68],
      rotationY: 0.08,
      build: (group) => {
        const w = 1.18;
        const h = 1.54;
        const cardGeo = new THREE.BoxGeometry(w, 0.035, h);
        const cardMat = new THREE.MeshStandardMaterial({
          color: 0xfdfcf8,
          roughness: 0.88,
        });
        const card = new THREE.Mesh(cardGeo, cardMat);
        card.castShadow = true;
        card.receiveShadow = true;
        group.add(card);

        const photoGeo = new THREE.PlaneGeometry(w - 0.1, h - 0.12);
        const photoMat = new THREE.MeshStandardMaterial({
          map: loadPhotoTexture('/assets/personal/lotus-popup-card.jpg'),
          roughness: 0.65,
        });
        const photo = new THREE.Mesh(photoGeo, photoMat);
        photo.rotation.x = -Math.PI / 2;
        photo.position.y = 0.019;
        group.add(photo);

        disposables.push(cardGeo, cardMat, photoGeo, photoMat);
      },
    });

    // 4. Fyodor & Midori paired photo print
    addInteractiveObject({
      id: 'raccoons',
      chapterId: 'fyodor-and-midori',
      label: 'Fyodor & Midori',
      position: [1.38, 0.055, 0.74],
      rotationY: -0.1,
      build: (group) => {
        const size = 1.24;
        const printGeo = new THREE.BoxGeometry(size, 0.03, size + 0.12);
        const printMat = new THREE.MeshStandardMaterial({
          color: 0xfefcf6,
          roughness: 0.86,
        });
        const print = new THREE.Mesh(printGeo, printMat);
        print.castShadow = true;
        print.receiveShadow = true;
        group.add(print);

        const photoGeo = new THREE.PlaneGeometry(size - 0.12, size - 0.12);
        const photoMat = new THREE.MeshStandardMaterial({
          map: loadPhotoTexture(
            '/assets/personal/fyodor-and-midori-keyholders.jpeg'
          ),
          roughness: 0.58,
        });
        const photo = new THREE.Mesh(photoGeo, photoMat);
        photo.rotation.x = -Math.PI / 2;
        photo.position.set(0, 0.017, -0.04);
        group.add(photo);

        disposables.push(printGeo, printMat, photoGeo, photoMat);
      },
    });

    // 5. Invitation envelope ("For Boka · Dec 11, 2026")
    addInteractiveObject({
      id: 'envelope',
      chapterId: 'correspondence-room',
      label: 'For Boka · Dec 11',
      position: [-1.14, 0.055, 1.32],
      rotationY: -0.06,
      build: (group) => {
        const w = 1.54;
        const h = 1.02;
        const envGeo = new THREE.BoxGeometry(w, 0.036, h);
        const envTex = createEnvelopeTexture();
        if (envTex) disposables.push(envTex);
        const envMat = new THREE.MeshStandardMaterial({
          map: envTex || undefined,
          color: 0xf8f3e8,
          roughness: 0.9,
        });
        const env = new THREE.Mesh(envGeo, envMat);
        env.castShadow = true;
        env.receiveShadow = true;
        group.add(env);

        const sealGeo = new THREE.CylinderGeometry(0.11, 0.115, 0.022, 24);
        const sealMat = new THREE.MeshStandardMaterial({
          color: 0xa65c55,
          roughness: 0.42,
        });
        const seal = new THREE.Mesh(sealGeo, sealMat);
        seal.position.set(0, 0.024, 0.02);
        seal.castShadow = true;
        group.add(seal);

        disposables.push(envGeo, envMat, sealGeo, sealMat);
      },
    });

    if (pendingTextures === 0) {
      markReadyOnceLoaded();
    }

    const safetyReadyTimer = window.setTimeout(() => {
      markReadyOnceLoaded();
    }, 1500);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(99, 99);
    let targetCamX = 0;
    let targetCamZ = 5.25;
    let currentHover = null;
    let pointerActive = false;

    let pointerDirty = false;

    const updatePointer = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(nx, ny);
      pointerActive = true;
      pointerDirty = true;
      targetCamX = THREE.MathUtils.clamp(nx * 0.28, -0.32, 0.32);
      targetCamZ = 5.25 + THREE.MathUtils.clamp(-ny * 0.18, -0.2, 0.2);
      scheduleRender();
    };

    const handlePointerMove = (e) => updatePointer(e.clientX, e.clientY);
    const handlePointerLeave = () => {
      pointerActive = false;
      pointerDirty = false;
      pointer.set(99, 99);
      targetCamX = 0;
      targetCamZ = 5.25;
      if (currentHover !== null) {
        currentHover = null;
        setHoveredId(null);
        callbacksRef.current.onHoverChange?.(null);
      }
      renderer.domElement.style.cursor = 'default';
      scheduleRender();
    };

    const handleClick = (e) => {
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveGroups, true);
      if (hits.length > 0) {
        let obj = hits[0].object;
        while (obj && !obj.userData?.id) {
          obj = obj.parent;
        }
        if (obj?.userData?.chapterId) {
          callbacksRef.current.onSelectKeepsake?.(obj.userData.id, obj.userData.chapterId);
        }
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);
    renderer.domElement.addEventListener('click', handleClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      scheduleRender();
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) scheduleRender();
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const handleVisibility = () => {
      if (!document.hidden && isVisible) {
        scheduleRender();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const animate = () => {
      rafId = 0;
      if (!isVisible || document.hidden) return;

      const camDelta =
        Math.abs(targetCamX - camera.position.x) +
        Math.abs(targetCamZ - camera.position.z);
      camera.position.x += (targetCamX - camera.position.x) * 0.08;
      camera.position.z += (targetCamZ - camera.position.z) * 0.08;
      camera.lookAt(0, 0, 0.08);

      if (pointerActive && pointerDirty) {
        pointerDirty = false;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveGroups, true);
        let hitId = null;
        if (hits.length > 0) {
          let obj = hits[0].object;
          while (obj && !obj.userData?.id) {
            obj = obj.parent;
          }
          hitId = obj?.userData?.id || null;
        }
        if (hitId !== currentHover) {
          currentHover = hitId;
          setHoveredId(hitId);
          callbacksRef.current.onHoverChange?.(hitId);
          renderer.domElement.style.cursor = hitId ? 'pointer' : 'default';
        }
      }

      let groupDelta = 0;
      for (const grp of interactiveGroups) {
        const isHit = grp.userData.id === currentHover;
        const targetY = grp.userData.baseY + (isHit ? 0.16 : 0);
        const diff = targetY - grp.userData.currentY;
        groupDelta += Math.abs(diff);
        grp.userData.currentY += diff * 0.14;
        grp.position.y = grp.userData.currentY;
      }

      renderer.render(scene, camera);

      if (pendingTextures === 0 && settledFrames >= 2) {
        markReadyOnceLoaded();
      }
      if (settledFrames < 5) settledFrames += 1;

      if (camDelta > 0.0005 || groupDelta > 0.0005 || settledFrames < 3) {
        rafId = requestAnimationFrame(animate);
      }
    };

    scheduleRender = () => {
      if (rafId === 0 && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(animate);
      }
    };

    scheduleRender();

    return () => {
      window.clearTimeout(safetyReadyTimer);
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('click', handleClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleLost);
      for (const d of disposables) {
        if (d && typeof d.dispose === 'function') d.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="keepsake-canvas-host"
      data-hovered={hoveredId || ''}
      aria-hidden="true"
    />
  );
}
