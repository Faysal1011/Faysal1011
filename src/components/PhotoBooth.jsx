import React, { useCallback, useEffect, useRef, useState } from 'react';
import Peer from 'peerjs';
import { BOOTH_COPY, SITE_INFO } from '../data/personalContent';
import { BOOTH_FILTERS, drawFilterOnCanvas, getBoothFilter } from './PhotoBoothFilters';
import {
  AlpanaCorner,
  BotanicalDividerIcon,
  LotusSealIcon,
} from './Botanicals';
import './PhotoBooth.css';

function generateRoomCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `TTWK-${num}`;
}

function getBoothParamsFromHash() {
  if (typeof window === 'undefined') return { room: '', person: '' };
  const hash = window.location.hash || '';
  const queryPart = hash.includes('?') ? hash.split('?')[1] : window.location.search.slice(1);
  const params = new URLSearchParams(queryPart);
  const room = (params.get('room') || '').trim().toUpperCase();
  const rawTo = (params.get('to') || '').trim().toLowerCase();
  const person = rawTo === 'faysal' ? 'Faysal' : rawTo === 'maliha' ? 'Maliha' : '';
  return { room, person };
}

function getPersonNotes(person) {
  if (person === SITE_INFO.recipientName) {
    return {
      doodleNote: BOOTH_COPY.remoteDoodle,
      funnyNote: BOOTH_COPY.localFunny,
    };
  }
  return {
    doodleNote: BOOTH_COPY.localDoodle,
    funnyNote: BOOTH_COPY.remoteFunny,
  };
}

function BoothFilterOverlay({ overlay, doodleNote, funnyNote }) {
  if (!overlay || Object.keys(overlay).length === 0) return null;

  return (
    <div className="booth-ar-stage" aria-hidden="true">
      {/* Retro Film Effects */}
      {overlay.vintageTint && <div className="ar-vintage-tint" />}
      {overlay.vignette && <div className="ar-vignette" />}
      {overlay.grain && <div className="ar-film-grain" />}
      {overlay.dateStamp && <span className="ar-date-stamp">&apos;26 12 11</span>}

      {/* Cheek Blush */}
      {overlay.blush && (
        <div className="ar-blush-pair">
          <span className="ar-blush-cheek left" />
          <span className="ar-blush-cheek right" />
        </div>
      )}

      {overlay.heavyBlush && (
        <div className="ar-blush-pair is-heavy">
          <span className="ar-blush-cheek left">
            <span className="ar-blush-strokes" />
          </span>
          <span className="ar-blush-cheek right">
            <span className="ar-blush-strokes" />
          </span>
        </div>
      )}

      {/* Heart Burst: Heart Sunglasses, Floating Hearts & Doodle Text */}
      {overlay.glasses && (
        <div className="ar-glasses-overlay">
          <svg
            className="ar-heart-shades-svg"
            viewBox="0 0 240 100"
            fill="none"
          >
            <path
              d="M96 38 Q120 26 144 38"
              stroke="#9e2a2b"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M62 82 C62 82 26 56 26 35 C26 22 36 14 48 14 C55 14 60 18 62 24 C64 18 69 14 76 14 C88 14 98 22 98 35 C98 56 62 82 62 82 Z"
              fill="rgba(214, 72, 108, 0.78)"
              stroke="#9e2a2b"
              strokeWidth="4"
            />
            <path
              d="M178 82 C178 82 142 56 142 35 C142 22 152 14 164 14 C171 14 176 18 178 24 C180 18 185 14 192 14 C204 14 214 22 214 35 C214 56 178 82 178 82 Z"
              fill="rgba(214, 72, 108, 0.78)"
              stroke="#9e2a2b"
              strokeWidth="4"
            />
            <path
              d="M40 31 Q46 22 55 26"
              stroke="rgba(255, 254, 249, 0.8)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M156 31 Q162 22 171 26"
              stroke="rgba(255, 254, 249, 0.8)"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      {overlay.hearts && (
        <div className="ar-floating-hearts">
          <span className="ar-heart-doodle h1">♡</span>
          <span className="ar-heart-doodle h2">♥</span>
          <span className="ar-heart-doodle h3">♡</span>
          <span className="ar-heart-doodle h4">♥</span>
        </div>
      )}

      {overlay.text && <span className="doodle-text">{doodleNote}</span>}

      {/* Flower Crown */}
      {overlay.crown && (
        <div className="ar-crown-overlay">
          <svg className="ar-crown-svg" viewBox="0 0 260 90" fill="none">
            <path
              d="M32 62 Q130 22 228 62"
              stroke="#526b52"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {[
              { x: 46, y: 55, r: 14 },
              { x: 84, y: 40, r: 16 },
              { x: 130, y: 33, r: 19 },
              { x: 176, y: 40, r: 16 },
              { x: 214, y: 55, r: 14 },
            ].map((flower, idx) => (
              <g key={idx} transform={`translate(${flower.x}, ${flower.y})`}>
                {Array.from({ length: 10 }).map((_, p) => (
                  <ellipse
                    key={p}
                    cx="0"
                    cy={-flower.r * 0.72}
                    rx={flower.r * 0.25}
                    ry={flower.r * 0.45}
                    fill="#f2b229"
                    stroke="#a3583f"
                    strokeWidth="1"
                    transform={`rotate(${p * 36})`}
                  />
                ))}
                <circle r={flower.r * 0.38} fill="#5a3a22" />
              </g>
            ))}
          </svg>
        </div>
      )}

      {/* Cat Ears, Whiskers & Nose */}
      {overlay.catEars && (
        <div className="ar-cat-overlay">
          <svg className="ar-cat-ears-svg" viewBox="0 0 240 90" fill="none">
            <path
              d="M42 74 L56 18 L98 60 Z"
              fill="#f2b229"
              stroke="#a3583f"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M51 64 L59 30 L84 56 Z" fill="rgba(212, 93, 121, 0.58)" />
            <path
              d="M198 74 L184 18 L142 60 Z"
              fill="#f2b229"
              stroke="#a3583f"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M189 64 L181 30 L156 56 Z" fill="rgba(212, 93, 121, 0.58)" />
          </svg>
        </div>
      )}

      {overlay.nose && <span className="ar-cat-nose" />}

      {overlay.whiskers && (
        <div className="ar-cat-whiskers">
          <div className="cat-whiskers-left">
            <span />
            <span />
            <span />
          </div>
          <div className="cat-whiskers-right">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}

      {/* Sparkles & Stars */}
      {overlay.sparkles && (
        <div className="ar-sparkles">
          <span className="ar-sparkle s1">✦</span>
          <span className="ar-sparkle s2">✧</span>
          <span className="ar-sparkle s3">✦</span>
          <span className="ar-sparkle s4">✧</span>
        </div>
      )}

      {overlay.stars && (
        <div className="ar-stars">
          <span className="ar-star st1">✦</span>
          <span className="ar-star st2">✦</span>
          <span className="ar-star st3">✦</span>
        </div>
      )}

      {/* Alpana Love */}
      {overlay.alpanaFrame && (
        <div className="ar-alpana-frame">
          <AlpanaCorner className="ar-alpana-corner tl" />
          <AlpanaCorner className="ar-alpana-corner tr" />
          <AlpanaCorner className="ar-alpana-corner bl" />
          <AlpanaCorner className="ar-alpana-corner br" />
        </div>
      )}

      {overlay.lotusDoodles && (
        <div className="ar-lotus-pair">
          <LotusSealIcon size={28} />
          <LotusSealIcon size={28} />
        </div>
      )}

      {overlay.kalkaSparkle && (
        <div className="ar-kalka-sparkles">
          <span className="ar-kalka-dot k1">✦</span>
          <span className="ar-kalka-dot k2">✧</span>
          <span className="ar-kalka-dot k3">✧</span>
        </div>
      )}

      {/* Funny Doodles */}
      {overlay.scribbles && (
        <svg className="ar-scribbles-svg" viewBox="0 0 240 300" fill="none">
          <ellipse
            cx="120"
            cy="44"
            rx="46"
            ry="11"
            transform="rotate(-4 120 44)"
            stroke="#f2b229"
            strokeWidth="3.2"
          />
          <path
            d="M36 78 C20 68, 48 54, 34 42"
            stroke="#9e2a2b"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {overlay.arrowNote && (
            <path
              d="M178 78 Q162 102 142 108 M150 99 L140 109 L153 115"
              stroke="#fffef9"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      )}

      {overlay.funnyText && <span className="ar-funny-note">{funnyNote}</span>}
    </div>
  );
}

const PEER_ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
  { urls: 'stun:stun.cloudflare.com:3478' },
];

export function PhotoBooth({
  active = true,
  onBackToBook,
  onOpenLetter,
  onPaperSound,
  onChimeSound,
}) {
  const initialParams = useRef(getBoothParamsFromHash());
  const initialInviteCode = useRef(initialParams.current.room);

  const [role, setRole] = useState(initialInviteCode.current ? 'guest' : 'host');
  const [localPerson, setLocalPerson] = useState(
    () =>
      initialParams.current.person ||
      (initialInviteCode.current ? 'Faysal' : 'Maliha')
  );
  const [roomCode, setRoomCode] = useState(
    () => initialInviteCode.current || generateRoomCode()
  );
  const [joinInput, setJoinInput] = useState(initialInviteCode.current || '');
  const [showJoinForm, setShowJoinForm] = useState(false);
  const [mediaReady, setMediaReady] = useState(false);
  const [status, setStatus] = useState('starting'); // starting | waiting | connecting | connected | error
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [micMuted, setMicMuted] = useState(false);
  const [camPaused, setCamPaused] = useState(false);
  const [mediaDebug, setMediaDebug] = useState({
    hasStream: false,
    videoWidth: 0,
    videoHeight: 0,
    readyState: 0,
    paused: true,
    trackState: 'none',
    error: '',
  });

  const remotePerson = localPerson === 'Maliha' ? 'Faysal' : 'Maliha';
  const remotePersonRef = useRef(remotePerson);
  remotePersonRef.current = remotePerson;
  const localNotes = getPersonNotes(localPerson);
  const remoteNotes = getPersonNotes(remotePerson);

  // Filter & Capture state
  const [activeFilter, setActiveFilter] = useState('heart-burst');
  const [countdown, setCountdown] = useState(null);
  const [flashActive, setFlashActive] = useState(false);
  const [capturedUrl, setCapturedUrl] = useState(null);
  const [frameCaption, setFrameCaption] = useState(BOOTH_COPY.defaultCaption);

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const localStreamRef = useRef(null);
  const remoteStreamRef = useRef(null);
  const peerRef = useRef(null);
  const callRef = useRef(null);
  const timersRef = useRef([]);
  const soundCallbacksRef = useRef({ onPaperSound, onChimeSound });
  soundCallbacksRef.current = { onPaperSound, onChimeSound };

  useEffect(() => {
    const syncFromHash = () => {
      const next = getBoothParamsFromHash();
      if (next.room) {
        setErrorMsg('');
        setRoomCode(next.room);
        setJoinInput(next.room);
        setRole('guest');
        setStatus('connecting');
      }
      if (next.person) {
        setLocalPerson(next.person);
      }
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const syncLocalVideoMetrics = useCallback((node, streamOverride) => {
    const videoEl = node || localVideoRef.current;
    const stream = streamOverride !== undefined ? streamOverride : localStreamRef.current;
    const vTrack = stream?.getVideoTracks?.()[0];
    setMediaDebug((prev) => ({
      ...prev,
      hasStream: Boolean(stream),
      videoWidth: videoEl?.videoWidth || 0,
      videoHeight: videoEl?.videoHeight || 0,
      readyState: videoEl?.readyState ?? 0,
      paused: videoEl?.paused ?? true,
      trackState: vTrack ? `${vTrack.readyState}/${vTrack.enabled ? 'on' : 'off'}` : 'none',
    }));
  }, []);

  const ensureVideoPlays = useCallback(
    (node, stream) => {
      if (!node) return;
      node.muted = true;
      node.defaultMuted = true;
      node.playsInline = true;
      node.setAttribute('muted', '');
      node.setAttribute('playsinline', '');
      if (stream && node.srcObject !== stream) {
        node.srcObject = stream;
      }
      if (node.srcObject) {
        node.play?.().catch((playErr) => {
          if (playErr?.name === 'AbortError') return;
          setMediaDebug((prev) => ({
            ...prev,
            error: playErr
              ? `${playErr.name || 'PlayError'}: ${playErr.message || 'play() rejected'}`
              : prev.error,
          }));
        });
      }
      syncLocalVideoMetrics(node, stream);
    },
    [syncLocalVideoMetrics]
  );

  // Callback ref so localStreamRef.current is always attached & playing when <video> mounts/re-mounts
  const attachLocalVideo = useCallback(
    (node) => {
      localVideoRef.current = node;
      if (!node) return;
      ensureVideoPlays(node, localStreamRef.current);
    },
    [ensureVideoPlays]
  );

  // Re-attach remote stream if returning from Captured Preview ("Retake photo")
  useEffect(() => {
    if (capturedUrl) return;
    if (remoteVideoRef.current && remoteStreamRef.current) {
      if (remoteVideoRef.current.srcObject !== remoteStreamRef.current) {
        remoteVideoRef.current.srcObject = remoteStreamRef.current;
      }
      remoteVideoRef.current.play?.().catch(() => {});
    }
  }, [capturedUrl]);

  // Start local camera & microphone once the floral gate is unlocked
  useEffect(() => {
    if (!active) return undefined;
    let isMounted = true;

    async function initMedia() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (!isMounted) return;
        const msg = 'Camera access requires a secure HTTPS connection in Chrome.';
        setStatus('error');
        setErrorMsg(msg);
        setMediaDebug((prev) => ({ ...prev, hasStream: false, error: msg }));
        return;
      }

      setMediaDebug((prev) => ({ ...prev, error: '' }));

      try {
        let stream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user' },
            audio: true,
          });
        } catch (primaryErr) {
          if (!isMounted) return;
          try {
            stream = await navigator.mediaDevices.getUserMedia({
              video: true,
              audio: false,
            });
          } catch (fallbackErr) {
            throw fallbackErr || primaryErr;
          }
        }
        if (!isMounted) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        localStreamRef.current = stream;
        if (localVideoRef.current) {
          ensureVideoPlays(localVideoRef.current, stream);
        } else {
          syncLocalVideoMetrics(null, stream);
        }
        setMediaReady(true);
        setStatus(initialInviteCode.current ? 'connecting' : 'waiting');
      } catch (err) {
        if (!isMounted) return;
        const errName = err?.name || 'MediaError';
        const errDetail = err?.message ? `${errName}: ${err.message}` : errName;
        setStatus('error');
        setErrorMsg(
          `Camera or microphone access failed (${errName}). Please allow access and reload.`
        );
        setMediaDebug((prev) => ({
          ...prev,
          hasStream: false,
          error: errDetail,
        }));
      }
    }

    initMedia();

    return () => {
      isMounted = false;
      setMediaReady(false);
      callRef.current?.close();
      peerRef.current?.destroy();
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
      remoteStreamRef.current = null;
      setMediaDebug({
        hasStream: false,
        videoWidth: 0,
        videoHeight: 0,
        readyState: 0,
        paused: true,
        trackState: 'none',
        error: '',
      });
    };
  }, [active, ensureVideoPlays, syncLocalVideoMetrics]);

  // Initialize PeerJS host or connect as guest once local stream is ready
  useEffect(() => {
    if (!active || !mediaReady || !localStreamRef.current) return undefined;

    callRef.current?.close();
    peerRef.current?.destroy();
    remoteStreamRef.current = null;

    let retryTimer = null;
    let disposed = false;

    const peerId = role === 'host' ? roomCode : undefined;
    const peer = new Peer(peerId, {
      debug: 0,
      config: { iceServers: PEER_ICE_SERVERS },
    });
    peerRef.current = peer;

    const attachRemoteStream = (remoteStream) => {
      if (retryTimer) {
        window.clearTimeout(retryTimer);
        retryTimer = null;
      }
      remoteStreamRef.current = remoteStream;
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = remoteStream;
        remoteVideoRef.current.play?.().catch(() => {});
      }
      setErrorMsg('');
      setStatus('connected');
      soundCallbacksRef.current.onChimeSound?.(659.25);
    };

    const callHostRoom = () => {
      if (disposed || peer.destroyed || !localStreamRef.current) return;
      callRef.current?.close();
      setStatus('connecting');
      const call = peer.call(roomCode, localStreamRef.current);
      if (!call) return;
      callRef.current = call;
      call.on('stream', attachRemoteStream);
      call.on('close', () => {
        remoteStreamRef.current = null;
        setStatus('waiting');
      });
    };

    peer.on('open', () => {
      if (role === 'guest' && roomCode) {
        callHostRoom();
      } else {
        setStatus('waiting');
      }
    });

    peer.on('call', (incomingCall) => {
      incomingCall.answer(localStreamRef.current);
      callRef.current = incomingCall;
      incomingCall.on('stream', attachRemoteStream);
      incomingCall.on('close', () => {
        remoteStreamRef.current = null;
        setStatus('waiting');
      });
    });

    peer.on('error', (err) => {
      if (err.type === 'unavailable-id') {
        setRole('guest');
        setStatus('connecting');
      } else if (err.type === 'peer-unavailable') {
        setErrorMsg(`Waiting for ${remotePersonRef.current} to open room ${roomCode}… retrying automatically.`);
        if (role === 'guest' && !disposed && !remoteStreamRef.current) {
          if (retryTimer) window.clearTimeout(retryTimer);
          retryTimer = window.setTimeout(callHostRoom, 3000);
        }
      } else if (
        err.type === 'network' ||
        err.type === 'server-error' ||
        err.type === 'socket-error'
      ) {
        setErrorMsg('Connection interrupted. Check your network or try copying a fresh room.');
      }
    });

    return () => {
      disposed = true;
      if (retryTimer) window.clearTimeout(retryTimer);
      callRef.current?.close();
      peer.destroy();
    };
  }, [active, mediaReady, role, roomCode]);

  const handleCopyInvite = async () => {
    const inviteUrl = `${window.location.origin}${window.location.pathname}#booth?room=${encodeURIComponent(roomCode)}&to=${encodeURIComponent(remotePerson)}`;
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      onPaperSound?.();
      const copyTimer = window.setTimeout(() => setCopied(false), 2400);
      timersRef.current.push(copyTimer);
    } catch {
      window.prompt('Copy invite link:', inviteUrl);
    }
  };

  const toggleMute = () => {
    const track = localStreamRef.current?.getAudioTracks()[0];
    if (!track) return;
    track.enabled = !track.enabled;
    setMicMuted(!track.enabled);
  };

  const toggleCamera = () => {
    const track = localStreamRef.current?.getVideoTracks()[0];
    if (!track) return;
    track.enabled = !track.enabled;
    setCamPaused(!track.enabled);
  };

  const drawMirroredVideo = (ctx, video, dx, dy, dWidth, dHeight) => {
    if (!video || video.readyState < 2) {
      ctx.fillStyle = '#f5eedc';
      ctx.fillRect(dx, dy, dWidth, dHeight);
      ctx.fillStyle = '#756e63';
      ctx.font = 'italic 20px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('Waiting…', dx + dWidth / 2, dy + dHeight / 2);
      return;
    }

    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const targetRatio = dWidth / dHeight;
    const sourceRatio = vw / vh;

    let sx = 0;
    let sy = 0;
    let sw = vw;
    let sh = vh;

    if (sourceRatio > targetRatio) {
      sw = vh * targetRatio;
      sx = (vw - sw) / 2;
    } else {
      sh = vw / targetRatio;
      sy = (vh - sh) / 2;
    }

    ctx.save();
    ctx.translate(dx + dWidth, dy);
    ctx.scale(-1, 1);
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, dWidth, dHeight);
    ctx.restore();
  };

  const captureCompositePhoto = useCallback(() => {
    const canvas = document.createElement('canvas');
    const pad = 44;
    const gap = 20;
    const w = 520;
    const h = 650;
    const footerH = 148;

    canvas.width = pad * 2 + w * 2 + gap;
    canvas.height = pad + h + footerH;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background & Paper board
    ctx.fillStyle = '#fffef9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(158, 42, 43, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);

    const drawFeedWithFilter = (video, dx, dy, label, doodleNote, funnyNote) => {
      drawMirroredVideo(ctx, video, dx, dy, w, h);

      drawFilterOnCanvas(ctx, activeFilter, {
        dx,
        dy,
        w,
        h,
        doodleNote,
        funnyNote,
      });

      // Inner photo border
      ctx.strokeStyle = 'rgba(31, 30, 27, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(dx, dy, w, h);

      // Feed tag pill
      ctx.save();
      ctx.font = '20px "Caveat", cursive, sans-serif';
      const pillW = Math.max(58, ctx.measureText(label).width + 24);
      ctx.fillStyle = 'rgba(255, 254, 249, 0.9)';
      ctx.strokeStyle = 'rgba(31, 30, 27, 0.14)';
      ctx.lineWidth = 1;
      ctx.fillRect(dx + 16, dy + h - 46, pillW, 30);
      ctx.strokeRect(dx + 16, dy + h - 46, pillW, 30);
      ctx.fillStyle = '#1f1e1b';
      ctx.textAlign = 'left';
      ctx.fillText(label, dx + 28, dy + h - 25);
      ctx.restore();
    };

    drawFeedWithFilter(
      localVideoRef.current,
      pad,
      pad,
      localPerson,
      localNotes.doodleNote,
      localNotes.funnyNote
    );
    drawFeedWithFilter(
      remoteVideoRef.current,
      pad + w + gap,
      pad,
      remotePerson,
      remoteNotes.doodleNote,
      remoteNotes.funnyNote
    );

    // Title Block
    const cx = canvas.width / 2;
    ctx.fillStyle = '#9e2a2b';
    ctx.font = '600 16px "Instrument Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(BOOTH_COPY.frameBrand, cx, pad + h + 44);

    ctx.fillStyle = '#1f1e1b';
    ctx.font = 'italic 28px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(
      frameCaption.trim() || BOOTH_COPY.defaultCaption,
      cx,
      pad + h + 86
    );

    ctx.fillStyle = '#756e63';
    ctx.font = '14px "Instrument Sans", sans-serif';
    ctx.fillText(SITE_INFO.dateRange, cx, pad + h + 118);

    setCapturedUrl(canvas.toDataURL('image/png'));
  }, [activeFilter, frameCaption, localNotes, localPerson, remoteNotes, remotePerson]);

  const handleStartCountdown = () => {
    if (countdown !== null) return;
    setCountdown(3);
    onChimeSound?.(523.25);

    const t1 = window.setTimeout(() => {
      setCountdown(2);
      onChimeSound?.(587.33);
    }, 900);

    const t2 = window.setTimeout(() => {
      setCountdown(1);
      onChimeSound?.(659.25);
    }, 1800);

    const t3 = window.setTimeout(() => {
      setCountdown(null);
      setFlashActive(true);
      onPaperSound?.();
      captureCompositePhoto();
      const t4 = window.setTimeout(() => setFlashActive(false), 320);
      timersRef.current.push(t4);
    }, 2700);

    timersRef.current.push(t1, t2, t3);
  };

  const currentOverlay = getBoothFilter(activeFilter).overlay;

  return (
    <section className="photo-booth-room" aria-labelledby="booth-heading">
      {flashActive && <div className="booth-shutter-flash" aria-hidden="true" />}

      <div className="room-top-bar">
        <button type="button" className="quiet-back-btn" onClick={onBackToBook}>
          ← Back to Keepsakes
        </button>
        {onOpenLetter && (
          <button
            type="button"
            className="quiet-back-btn"
            onClick={onOpenLetter}
          >
            Read Letter
          </button>
        )}
      </div>

      <header className="booth-header">
        <span className="chapter-numeral">{BOOTH_COPY.eyebrow}</span>
        <h1 id="booth-heading" className="chapter-heading">
          {BOOTH_COPY.heading}
        </h1>
        <p className="booth-subtitle">{BOOTH_COPY.subtitle}</p>
      </header>

      {/* Connection bar */}
      <div className="booth-connection-bar">
        <div className="booth-room-info">
          <span className="booth-status-pill" data-status={status}>
            <span className="booth-status-dot" aria-hidden="true" />
            {status === 'connected'
              ? `Connected with ${remotePerson}`
              : status === 'connecting'
                ? `Connecting to ${roomCode}…`
                : `Room ${roomCode} · Waiting for ${remotePerson}`}
          </span>
          {status !== 'connected' && (
            <button type="button" className="btn-editorial-quiet" onClick={handleCopyInvite}>
              {copied ? BOOTH_COPY.inviteCopied : `Invite ${remotePerson}`}
            </button>
          )}
          <div className="booth-person-toggle" role="group" aria-label="Who is on this camera">
            <span className="booth-person-prefix">I&apos;m</span>
            {['Maliha', 'Faysal'].map((person) => (
              <button
                key={person}
                type="button"
                className={`booth-person-pill ${localPerson === person ? 'is-active' : ''}`}
                aria-pressed={localPerson === person}
                onClick={() => {
                  if (localPerson !== person) {
                    setLocalPerson(person);
                    onPaperSound?.();
                  }
                }}
              >
                {person}
              </button>
            ))}
          </div>
        </div>

        <div className="booth-room-actions">
          {!showJoinForm ? (
            <button
              type="button"
              className="booth-join-toggle"
              onClick={() => setShowJoinForm(true)}
            >
              Join another room
            </button>
          ) : (
            <form
              className="booth-join-form"
              onSubmit={(e) => {
                e.preventDefault();
                const val = joinInput.trim().toUpperCase();
                if (val) {
                  setErrorMsg('');
                  setRoomCode(val);
                  setRole('guest');
                  setStatus('connecting');
                  setShowJoinForm(false);
                  onPaperSound?.();
                }
              }}
            >
              <input
                type="text"
                value={joinInput}
                onChange={(e) => setJoinInput(e.target.value)}
                placeholder="Room code (e.g. TTWK-1234)"
                aria-label="Room code"
              />
              <button type="submit" className="btn-editorial-quiet">
                Join
              </button>
              <button
                type="button"
                className="booth-join-toggle"
                onClick={() => setShowJoinForm(false)}
              >
                Cancel
              </button>
            </form>
          )}
        </div>
      </div>

      {errorMsg && (
        <p className="booth-error-note" role="alert">
          {errorMsg}
        </p>
      )}

      <div className="booth-debug-readout" aria-live="polite">
        <span>
          <strong>status:</strong> {status}
        </span>
        <span>
          <strong>active:</strong> {String(active)}
        </span>
        <span>
          <strong>hasStream:</strong> {String(mediaDebug.hasStream)}
        </span>
        <span>
          <strong>video:</strong> {mediaDebug.videoWidth}×{mediaDebug.videoHeight} (rs:{mediaDebug.readyState}, paused:{String(mediaDebug.paused)})
        </span>
        <span>
          <strong>track:</strong> {mediaDebug.trackState}
        </span>
        <span>
          <strong>error:</strong> {mediaDebug.error || errorMsg || 'none'}
        </span>
      </div>

      {!capturedUrl ? (
        <div className="booth-polaroid-frame">
          <AlpanaCorner className="booth-corner-alpana tl" />
          <AlpanaCorner className="booth-corner-alpana br" />

          <div className="booth-dual-grid">
            {/* Local Feed */}
            <div className="booth-feed-slot">
              <video
                ref={attachLocalVideo}
                autoPlay
                playsInline
                muted
                className="booth-video mirrored"
                onLoadedMetadata={(e) => {
                  ensureVideoPlays(e.currentTarget, localStreamRef.current);
                }}
                onPlaying={(e) => syncLocalVideoMetrics(e.currentTarget)}
                onResize={(e) => syncLocalVideoMetrics(e.currentTarget)}
                onPause={(e) => syncLocalVideoMetrics(e.currentTarget)}
                onError={(e) => {
                  const vErr = e.currentTarget.error;
                  setMediaDebug((prev) => ({
                    ...prev,
                    error: vErr ? `VideoError(${vErr.code}): ${vErr.message || 'playback failed'}` : 'VideoElementError',
                  }));
                }}
              />
              <BoothFilterOverlay
                overlay={currentOverlay}
                doodleNote={localNotes.doodleNote}
                funnyNote={localNotes.funnyNote}
              />
              <span className="booth-feed-tag">{localPerson}</span>
            </div>

            {/* Remote Feed */}
            <div className="booth-feed-slot">
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                className="booth-video mirrored"
              />

              {status === 'connected' && (
                <BoothFilterOverlay
                  overlay={currentOverlay}
                  doodleNote={remoteNotes.doodleNote}
                  funnyNote={remoteNotes.funnyNote}
                />
              )}

              <span className="booth-feed-tag">{remotePerson}</span>

              {status !== 'connected' && (
                <div className="booth-waiting-overlay">
                  <LotusSealIcon size={28} />
                  <p>
                    {role === 'host'
                      ? `Send the invite link to ${remotePerson} so ${
                          remotePerson === 'Maliha' ? 'she' : 'he'
                        } can step into the booth.`
                      : `Connecting to ${remotePerson}…`}
                  </p>
                </div>
              )}
            </div>

            {countdown !== null && (
              <div className="booth-countdown-overlay" aria-live="assertive">
                <span>{countdown}</span>
              </div>
            )}
          </div>

          {/* Filters Carousel */}
          <div className="filter-carousel-wrap" role="region" aria-label="Photo booth filters">
            <div className="filter-carousel">
              {BOOTH_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`filter-bubble-btn ${activeFilter === f.id ? 'is-active' : ''}`}
                  aria-pressed={activeFilter === f.id}
                  onClick={() => {
                    setActiveFilter(f.id);
                    onPaperSound?.();
                  }}
                >
                  <span className="filter-emoji-badge" aria-hidden="true">
                    {f.icon}
                  </span>
                  <span className="filter-label-txt">{f.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="booth-polaroid-footer">
            <input
              type="text"
              className="booth-caption-input"
              value={frameCaption}
              onChange={(e) => setFrameCaption(e.target.value)}
              aria-label="Photo caption"
            />
            <span className="booth-date-stamp">{SITE_INFO.dateRange}</span>
          </div>

          <div className="booth-controls-row">
            <button
              type="button"
              className="btn-editorial-quiet"
              onClick={toggleMute}
              aria-pressed={micMuted}
            >
              {micMuted ? 'Unmute mic' : 'Mute mic'}
            </button>
            <button
              type="button"
              className="btn-editorial-quiet"
              onClick={toggleCamera}
              aria-pressed={camPaused}
            >
              {camPaused ? 'Resume camera' : 'Pause camera'}
            </button>
            {activeFilter !== 'none' && (
              <button
                type="button"
                className="btn-editorial-quiet"
                onClick={() => {
                  setActiveFilter('none');
                  onPaperSound?.();
                }}
              >
                Clear filter
              </button>
            )}
            <button
              type="button"
              className="btn-editorial-primary booth-shutter-btn"
              onClick={handleStartCountdown}
              disabled={countdown !== null || status === 'error'}
            >
              {countdown !== null ? `Taking in ${countdown}…` : BOOTH_COPY.takePhotoLabel}
            </button>
          </div>
        </div>
      ) : (
        /* Preview & Download */
        <div className="booth-preview-chamber">
          <img
            src={capturedUrl}
            alt="Photo booth keepsake"
            className="booth-captured-img"
          />
          <div className="booth-controls-row">
            <button
              type="button"
              className="btn-editorial-quiet"
              onClick={() => setCapturedUrl(null)}
            >
              {BOOTH_COPY.retakeLabel}
            </button>
            <a
              href={capturedUrl}
              download={`the-things-we-kept-${roomCode.toLowerCase()}.png`}
              className="btn-editorial-primary"
              onClick={() => onChimeSound?.(659.25)}
            >
              {BOOTH_COPY.downloadLabel}
            </a>
          </div>
        </div>
      )}

      <div className="chapter-rule" aria-hidden="true">
        <BotanicalDividerIcon />
      </div>
    </section>
  );
}
