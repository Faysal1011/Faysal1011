import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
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

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://obbhjkapahcrtjqlfrnr.supabase.co';
const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_9AFCFqP1UYFLrVV2jdcxNQ_EwRcY83X';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const FRAME_WIDTH = 320;
const FRAME_HEIGHT = 400;
const FRAME_JPEG_QUALITY = 0.65;
const FRAME_INTERVAL_MS = 83; // ~12 fps

function createClientId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `client-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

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
  const [localStatus, setLocalStatus] = useState('starting'); // starting | ready | error
  const [localError, setLocalError] = useState('');
  const [localRetryTick, setLocalRetryTick] = useState(0);
  const [status, setStatus] = useState('starting'); // starting | waiting | connecting | connected | error
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [camPaused, setCamPaused] = useState(false);
  const [partnerTimedOut, setPartnerTimedOut] = useState(false);
  const [soloMode, setSoloMode] = useState(false);
  const [soloLayout, setSoloLayout] = useState('solo'); // 'solo' | 'dual'
  const [pose1Url, setPose1Url] = useState(null);
  const [remoteFrameUrl, setRemoteFrameUrl] = useState(null);
  const [channelStatus, setChannelStatus] = useState('CONNECTING');
  const [framesReceived, setFramesReceived] = useState(0);

  const remotePerson = localPerson === 'Maliha' ? 'Faysal' : 'Maliha';
  const localPersonRef = useRef(localPerson);
  localPersonRef.current = localPerson;
  const roleRef = useRef(role);
  roleRef.current = role;
  const camPausedRef = useRef(camPaused);
  camPausedRef.current = camPaused;
  const soloModeRef = useRef(soloMode);
  soloModeRef.current = soloMode;
  const localNotes = getPersonNotes(localPerson);
  const remoteNotes = getPersonNotes(remotePerson);

  // Filter & Capture state
  const [activeFilter, setActiveFilter] = useState('heart-burst');
  const [countdown, setCountdown] = useState(null);
  const countdownRef = useRef(countdown);
  countdownRef.current = countdown;
  const [flashActive, setFlashActive] = useState(false);
  const [capturedUrl, setCapturedUrl] = useState(null);
  const [frameCaption, setFrameCaption] = useState(BOOTH_COPY.defaultCaption);

  const clientIdRef = useRef(createClientId());
  const localVideoRef = useRef(null);
  const remoteImgRef = useRef(null);
  const localStreamRef = useRef(null);
  const offscreenCanvasRef = useRef(null);
  const pose1CanvasRef = useRef(null);
  const channelRef = useRef(null);
  const channelSubscribedRef = useRef(false);
  const statusRef = useRef(status);
  statusRef.current = status;
  const timersRef = useRef([]);
  const captureActionRef = useRef(null);
  const startCountdownLocalRef = useRef(null);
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

  const ensureVideoPlays = useCallback((node, stream) => {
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
        setLocalError(
          playErr
            ? `${playErr.name || 'PlayError'}: ${playErr.message || 'play() rejected'}`
            : ''
        );
      });
    }
  }, []);

  // Callback ref so localStreamRef.current is always attached & playing when <video> mounts/re-mounts
  const attachLocalVideo = useCallback(
    (node) => {
      localVideoRef.current = node;
      if (!node) return;
      ensureVideoPlays(node, localStreamRef.current);
    },
    [ensureVideoPlays]
  );

  // Re-attach local stream if returning from Captured Preview ("Retake") or toggling solo mode
  useEffect(() => {
    if (capturedUrl) return;
    if (mediaReady && localVideoRef.current && localStreamRef.current) {
      ensureVideoPlays(localVideoRef.current, localStreamRef.current);
    }
  }, [capturedUrl, mediaReady, soloMode, soloLayout, pose1Url, ensureVideoPlays]);

  // 10-second fallback timer: surfaces Solo / Dual-Snapshot Mode if partner hasn't joined yet
  useEffect(() => {
    if (!active || !mediaReady || status === 'connected') {
      setPartnerTimedOut(false);
      return undefined;
    }
    const timeoutId = window.setTimeout(() => {
      setPartnerTimedOut(true);
    }, 10000);
    return () => window.clearTimeout(timeoutId);
  }, [active, mediaReady, status, roomCode, role]);

  // Auto-return to live duo if partner connects before user snaps any solo/dual pose
  useEffect(() => {
    if (status === 'connected' && soloMode && !pose1Url && !capturedUrl && countdown === null) {
      setSoloMode(false);
    }
  }, [status, soloMode, pose1Url, capturedUrl, countdown]);

  // Cleanly remove Supabase channel when tab closes or refreshes
  useEffect(() => {
    const handleUnload = () => {
      try {
        if (channelRef.current) {
          supabase.removeChannel(channelRef.current);
          channelRef.current = null;
        }
      } catch {
        // ignore cleanup errors on unload
      }
    };
    window.addEventListener('beforeunload', handleUnload);
    window.addEventListener('pagehide', handleUnload);
    return () => {
      window.removeEventListener('beforeunload', handleUnload);
      window.removeEventListener('pagehide', handleUnload);
    };
  }, []);

  // Start local video-only camera once the floral gate is unlocked
  useEffect(() => {
    if (!active) return undefined;
    let isMounted = true;
    setLocalStatus('starting');
    setLocalError('');

    async function initMedia() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (!isMounted) return;
        setLocalStatus('error');
        setLocalError('Camera access requires a secure HTTPS connection in Chrome.');
        return;
      }

      try {
        let stream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user' },
            audio: false,
          });
        } catch (primaryErr) {
          if (!isMounted) return;
          console.warn('[PhotoBooth/Local] Primary getUserMedia failed, retrying basic video:', primaryErr);
          stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false,
          });
        }
        if (!isMounted) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        localStreamRef.current = stream;
        if (localVideoRef.current) {
          ensureVideoPlays(localVideoRef.current, stream);
        }
        setLocalStatus('ready');
        setMediaReady(true);
        setStatus((prev) =>
          prev === 'connected'
            ? prev
            : roleRef.current === 'guest'
              ? 'connecting'
              : 'waiting'
        );
      } catch (err) {
        if (!isMounted) return;
        const errName = err?.name || 'MediaError';
        const errDetail = err?.message ? `${errName}: ${err.message}` : errName;
        console.error('[PhotoBooth/Local] Camera access failed:', err);
        setLocalStatus('error');
        setLocalError(errDetail);
      }
    }

    initMedia();

    return () => {
      isMounted = false;
      setMediaReady(false);
      setLocalStatus('starting');
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
    };
  }, [active, localRetryTick, ensureVideoPlays]);

  // Connect to Supabase Realtime Broadcast & Presence channel `booth-${roomCode}`
  useEffect(() => {
    if (!active || !roomCode) return undefined;

    let disposed = false;
    channelSubscribedRef.current = false;
    setChannelStatus('CONNECTING');
    setFramesReceived(0);
    setRemoteFrameUrl(null);
    setErrorMsg('');

    const channelName = `booth-${roomCode}`;
    const clientId = clientIdRef.current;

    const channel = supabase.channel(channelName, {
      config: {
        presence: { key: clientId },
        broadcast: { self: false },
      },
    });
    channelRef.current = channel;

    channel.on('presence', { event: 'sync' }, () => {
      if (disposed) return;
      const presenceState = channel.presenceState();
      const otherKeys = Object.keys(presenceState).filter((key) => key !== clientId);
      if (otherKeys.length > 0) {
        const wasConnected = statusRef.current === 'connected';
        setStatus('connected');
        setErrorMsg('');
        if (!wasConnected) {
          soundCallbacksRef.current.onChimeSound?.(659.25);
        }
      } else {
        setRemoteFrameUrl(null);
        setStatus(roleRef.current === 'guest' ? 'connecting' : 'waiting');
      }
    });

    channel.on('broadcast', { event: 'frame' }, ({ payload }) => {
      if (disposed) return;
      const incomingImage = payload?.image || payload?.frame;
      if (!incomingImage) return;
      if (payload?.senderId && payload.senderId === clientId) return;
      setFramesReceived((n) => n + 1);
      setRemoteFrameUrl(incomingImage);
    });

    channel.on('broadcast', { event: 'filter' }, ({ payload }) => {
      if (disposed || !payload?.filterId || payload.senderId === clientId) return;
      setActiveFilter(payload.filterId);
    });

    channel.on('broadcast', { event: 'shutter' }, ({ payload }) => {
      if (disposed || payload?.senderId === clientId) return;
      if (!soloModeRef.current && countdownRef.current === null) {
        startCountdownLocalRef.current?.();
      }
    });

    channel.subscribe(async (subStatus) => {
      if (disposed) return;
      setChannelStatus(subStatus);
      if (subStatus === 'SUBSCRIBED') {
        channelSubscribedRef.current = true;
        setErrorMsg('');
        try {
          await channel.track({
            person: localPersonRef.current,
            joinedAt: Date.now(),
          });
        } catch (trackErr) {
          console.warn('[PhotoBooth/Supabase] Presence track failed:', trackErr);
        }
      } else if (subStatus === 'CHANNEL_ERROR' || subStatus === 'TIMED_OUT') {
        channelSubscribedRef.current = false;
        setErrorMsg('Realtime booth connection interrupted. Retrying…');
      } else if (subStatus === 'CLOSED') {
        channelSubscribedRef.current = false;
      }
    });

    return () => {
      disposed = true;
      channelSubscribedRef.current = false;
      if (channelRef.current === channel) {
        channelRef.current = null;
      }
      supabase.removeChannel(channel);
    };
  }, [active, roomCode]);

  // Update Presence metadata if user toggles between Maliha / Faysal while subscribed
  useEffect(() => {
    if (!channelRef.current || !channelSubscribedRef.current) return;
    channelRef.current
      .track({
        person: localPerson,
        joinedAt: Date.now(),
      })
      .catch(() => {});
  }, [localPerson]);

  // Broadcast local video frames at ~12 fps over Supabase Realtime
  useEffect(() => {
    if (!active || !mediaReady) return undefined;

    if (!offscreenCanvasRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = FRAME_WIDTH;
      canvas.height = FRAME_HEIGHT;
      offscreenCanvasRef.current = canvas;
    }

    const intervalId = window.setInterval(() => {
      const channel = channelRef.current;
      const video = localVideoRef.current;
      const canvas = offscreenCanvasRef.current;
      if (
        !channel ||
        !channelSubscribedRef.current ||
        camPausedRef.current ||
        !video ||
        video.readyState < 2 ||
        !canvas
      ) {
        return;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      drawMirroredVideo(ctx, video, 0, 0, FRAME_WIDTH, FRAME_HEIGHT);
      const dataUrl = canvas.toDataURL('image/jpeg', FRAME_JPEG_QUALITY);
      channel.send({
        type: 'broadcast',
        event: 'frame',
        payload: {
          image: dataUrl,
          sender: roleRef.current,
          senderId: clientIdRef.current,
        },
      });
    }, FRAME_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [active, mediaReady]);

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

  const enterSoloMode = useCallback(
    (layout = 'solo') => {
      pose1CanvasRef.current = null;
      setPose1Url(null);
      setSoloLayout(layout);
      setSoloMode(true);
      onPaperSound?.();
    },
    [onPaperSound]
  );

  const exitSoloMode = useCallback(() => {
    pose1CanvasRef.current = null;
    setPose1Url(null);
    setSoloMode(false);
    onPaperSound?.();
  }, [onPaperSound]);

  const renderPolaroidCanvas = useCallback(
    (panels) => {
      const canvas = document.createElement('canvas');
      const pad = 44;
      const gap = 20;
      const w = 520;
      const h = 650;
      const footerH = 148;
      const count = panels.length;

      canvas.width = pad * 2 + w * count + gap * Math.max(0, count - 1);
      canvas.height = pad + h + footerH;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Background & Paper board
      ctx.fillStyle = '#fffef9';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(158, 42, 43, 0.16)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);

      panels.forEach((panel, idx) => {
        const dx = pad + idx * (w + gap);
        const dy = pad;

        if (panel.canvasSource) {
          ctx.drawImage(panel.canvasSource, dx, dy, w, h);
        } else if (panel.imageSource) {
          if (panel.imageSource.complete && panel.imageSource.naturalWidth > 0) {
            ctx.drawImage(panel.imageSource, dx, dy, w, h);
          } else {
            drawMirroredVideo(ctx, null, dx, dy, w, h);
          }
        } else {
          drawMirroredVideo(ctx, panel.videoSource, dx, dy, w, h);
        }

        drawFilterOnCanvas(ctx, activeFilter, {
          dx,
          dy,
          w,
          h,
          doodleNote: panel.doodleNote,
          funnyNote: panel.funnyNote,
        });

        // Inner photo border
        ctx.strokeStyle = 'rgba(31, 30, 27, 0.14)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(dx, dy, w, h);

        // Feed tag pill
        ctx.save();
        ctx.font = '20px "Caveat", cursive, sans-serif';
        const pillW = Math.max(58, ctx.measureText(panel.label).width + 24);
        ctx.fillStyle = 'rgba(255, 254, 249, 0.9)';
        ctx.strokeStyle = 'rgba(31, 30, 27, 0.14)';
        ctx.lineWidth = 1;
        ctx.fillRect(dx + 16, dy + h - 46, pillW, 30);
        ctx.strokeRect(dx + 16, dy + h - 46, pillW, 30);
        ctx.fillStyle = '#1f1e1b';
        ctx.textAlign = 'left';
        ctx.fillText(panel.label, dx + 28, dy + h - 25);
        ctx.restore();
      });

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
    },
    [activeFilter, frameCaption]
  );

  const captureCompositePhoto = useCallback(() => {
    renderPolaroidCanvas([
      {
        videoSource: localVideoRef.current,
        label: localPerson,
        doodleNote: localNotes.doodleNote,
        funnyNote: localNotes.funnyNote,
      },
      {
        imageSource: remoteImgRef.current,
        label: remotePerson,
        doodleNote: remoteNotes.doodleNote,
        funnyNote: remoteNotes.funnyNote,
      },
    ]);
  }, [renderPolaroidCanvas, localPerson, localNotes, remotePerson, remoteNotes]);

  const captureSoloPhoto = useCallback(() => {
    renderPolaroidCanvas([
      {
        videoSource: localVideoRef.current,
        label: localPerson,
        doodleNote: localNotes.doodleNote,
        funnyNote: localNotes.funnyNote,
      },
    ]);
  }, [renderPolaroidCanvas, localPerson, localNotes]);

  const captureDualPose1 = useCallback(() => {
    const poseCanvas = document.createElement('canvas');
    poseCanvas.width = 520;
    poseCanvas.height = 650;
    const pCtx = poseCanvas.getContext('2d');
    if (!pCtx) return;
    drawMirroredVideo(pCtx, localVideoRef.current, 0, 0, 520, 650);
    pose1CanvasRef.current = poseCanvas;
    setPose1Url(poseCanvas.toDataURL('image/png'));
  }, []);

  const captureDualPose2 = useCallback(() => {
    renderPolaroidCanvas([
      {
        canvasSource: pose1CanvasRef.current,
        label: `${localPerson} · 1`,
        doodleNote: localNotes.doodleNote,
        funnyNote: localNotes.funnyNote,
      },
      {
        videoSource: localVideoRef.current,
        label: `${localPerson} · 2`,
        doodleNote: localNotes.doodleNote,
        funnyNote: localNotes.funnyNote,
      },
    ]);
  }, [renderPolaroidCanvas, localPerson, localNotes]);

  captureActionRef.current = () => {
    if (!soloMode) {
      captureCompositePhoto();
      return;
    }
    if (soloLayout === 'solo') {
      captureSoloPhoto();
      return;
    }
    if (!pose1CanvasRef.current) {
      captureDualPose1();
    } else {
      captureDualPose2();
    }
  };

  const startCountdownLocal = useCallback(() => {
    if (countdownRef.current !== null) return;
    setCountdown(3);
    soundCallbacksRef.current.onChimeSound?.(523.25);

    const t1 = window.setTimeout(() => {
      setCountdown(2);
      soundCallbacksRef.current.onChimeSound?.(587.33);
    }, 900);

    const t2 = window.setTimeout(() => {
      setCountdown(1);
      soundCallbacksRef.current.onChimeSound?.(659.25);
    }, 1800);

    const t3 = window.setTimeout(() => {
      setCountdown(null);
      setFlashActive(true);
      soundCallbacksRef.current.onPaperSound?.();
      captureActionRef.current?.();
      const t4 = window.setTimeout(() => setFlashActive(false), 320);
      timersRef.current.push(t4);
    }, 2700);

    timersRef.current.push(t1, t2, t3);
  }, []);

  startCountdownLocalRef.current = startCountdownLocal;

  const handleStartCountdown = () => {
    if (countdown !== null) return;
    if (!soloMode && channelRef.current && channelSubscribedRef.current) {
      channelRef.current.send({
        type: 'broadcast',
        event: 'shutter',
        payload: { senderId: clientIdRef.current },
      });
    }
    startCountdownLocal();
  };

  const handleSelectFilter = (filterId) => {
    setActiveFilter(filterId);
    onPaperSound?.();
    if (channelRef.current && channelSubscribedRef.current) {
      channelRef.current.send({
        type: 'broadcast',
        event: 'filter',
        payload: { filterId, senderId: clientIdRef.current },
      });
    }
  };

  const currentOverlay = getBoothFilter(activeFilter).overlay;
  const shutterLabel =
    countdown !== null
      ? `Taking in ${countdown}…`
      : soloMode
        ? soloLayout === 'solo'
          ? 'Take solo photo (3s)'
          : pose1Url
            ? 'Take Pose 2 (3s)'
            : 'Take Pose 1 (3s)'
        : BOOTH_COPY.takePhotoLabel;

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
              ? 'Both cameras connected'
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
                  setSoloMode(false);
                  setPose1Url(null);
                  pose1CanvasRef.current = null;
                  setShowJoinForm(false);
                  onPaperSound?.();
                }
              }}
            >
              <input
                id="booth-room-code-input"
                name="roomCode"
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

      {(errorMsg || localError) && (
        <div className="booth-error-note" role="alert">
          <span>{localError ? `Local camera: ${localError}` : errorMsg}</span>
        </div>
      )}

      <div className="booth-channel-status-line" aria-live="polite">
        <span>Channel: {channelStatus}</span>
        <span aria-hidden="true">·</span>
        <span>Frames received: {framesReceived}</span>
      </div>

      {!capturedUrl ? (
        <div className="booth-polaroid-frame">
          <AlpanaCorner className="booth-corner-alpana tl" />
          <AlpanaCorner className="booth-corner-alpana br" />

          {soloMode && (
            <div className="booth-solo-bar">
              <div className="booth-solo-modes" role="group" aria-label="Snapshot layout">
                <button
                  type="button"
                  className={`booth-person-pill ${soloLayout === 'solo' ? 'is-active' : ''}`}
                  aria-pressed={soloLayout === 'solo'}
                  onClick={() => enterSoloMode('solo')}
                >
                  Solo (1 photo)
                </button>
                <button
                  type="button"
                  className={`booth-person-pill ${soloLayout === 'dual' ? 'is-active' : ''}`}
                  aria-pressed={soloLayout === 'dual'}
                  onClick={() => enterSoloMode('dual')}
                >
                  Dual-Snapshot (2 poses)
                </button>
              </div>
              <button
                type="button"
                className="booth-join-toggle"
                onClick={exitSoloMode}
              >
                {status === 'connected'
                  ? `Switch to live duo with ${remotePerson}`
                  : 'Back to live booth'}
              </button>
            </div>
          )}

          <div
            className={`booth-dual-grid ${
              soloMode && soloLayout === 'solo' ? 'is-solo' : ''
            }`}
          >
            {/* Slot 1: Local Feed (or Pose 1 snapshot in Dual-Snapshot mode) */}
            <div className="booth-feed-slot">
              {soloMode && soloLayout === 'dual' && pose1Url ? (
                <img
                  src={pose1Url}
                  alt={`${localPerson} pose 1`}
                  className="booth-video"
                />
              ) : (
                <video
                  key="local-slot-1"
                  ref={attachLocalVideo}
                  autoPlay
                  playsInline
                  muted
                  className="booth-video mirrored"
                  onLoadedMetadata={(e) => {
                    ensureVideoPlays(e.currentTarget, localStreamRef.current);
                  }}
                  onCanPlay={(e) => {
                    if (e.currentTarget.paused) {
                      ensureVideoPlays(e.currentTarget, localStreamRef.current);
                    }
                  }}
                  onError={(e) => {
                    const vErr = e.currentTarget.error;
                    setLocalError(
                      vErr
                        ? `VideoError(${vErr.code}): ${vErr.message || 'playback failed'}`
                        : 'VideoElementError'
                    );
                  }}
                />
              )}
              {localStatus !== 'ready' && (
                <div className="booth-waiting-overlay">
                  <LotusSealIcon size={24} />
                  <p>
                    {localStatus === 'error'
                      ? localError || 'Camera unavailable.'
                      : 'Starting camera…'}
                  </p>
                  {localStatus === 'error' && (
                    <button
                      type="button"
                      className="btn-editorial-quiet"
                      onClick={() => setLocalRetryTick((n) => n + 1)}
                    >
                      Retry camera
                    </button>
                  )}
                </div>
              )}
              <BoothFilterOverlay
                overlay={currentOverlay}
                doodleNote={localNotes.doodleNote}
                funnyNote={localNotes.funnyNote}
              />
              <span className="booth-feed-tag">
                {soloMode && soloLayout === 'dual' ? `${localPerson} · 1` : localPerson}
              </span>
            </div>

            {/* Slot 2: Remote P2P Feed OR Pose 2 in Dual-Snapshot Mode */}
            {!(soloMode && soloLayout === 'solo') && (
              <div className="booth-feed-slot">
                {soloMode && soloLayout === 'dual' ? (
                  <>
                    {pose1Url ? (
                      <>
                        <video
                          key="local-slot-2"
                          ref={attachLocalVideo}
                          autoPlay
                          playsInline
                          muted
                          className="booth-video mirrored"
                          onLoadedMetadata={(e) => {
                            ensureVideoPlays(e.currentTarget, localStreamRef.current);
                          }}
                          onCanPlay={(e) => {
                            if (e.currentTarget.paused) {
                              ensureVideoPlays(e.currentTarget, localStreamRef.current);
                            }
                          }}
                        />
                        <BoothFilterOverlay
                          overlay={currentOverlay}
                          doodleNote={localNotes.doodleNote}
                          funnyNote={localNotes.funnyNote}
                        />
                      </>
                    ) : (
                      <div className="booth-waiting-overlay">
                        <LotusSealIcon size={26} />
                        <p>Pose 2 appears here after you snap Pose 1.</p>
                      </div>
                    )}
                    <span className="booth-feed-tag">{localPerson} · 2</span>
                  </>
                ) : (
                  <>
                    {remoteFrameUrl && (
                      <img
                        ref={remoteImgRef}
                        src={remoteFrameUrl}
                        alt={`${remotePerson} live camera`}
                        className="booth-video"
                      />
                    )}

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
                        {partnerTimedOut && localStatus === 'ready' && (
                          <button
                            type="button"
                            className="btn-editorial-quiet booth-solo-fallback-btn"
                            onClick={() => enterSoloMode('solo')}
                          >
                            Take Solo / Dual-Snapshot Mode
                          </button>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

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
                  onClick={() => handleSelectFilter(f.id)}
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
              id="booth-caption-input"
              name="frameCaption"
              type="text"
              className="booth-caption-input"
              value={frameCaption}
              onChange={(e) => setFrameCaption(e.target.value)}
              aria-label="Photo caption"
            />
            <span className="booth-date-stamp">{SITE_INFO.dateRange}</span>
          </div>

          {!soloMode && partnerTimedOut && status !== 'connected' && localStatus === 'ready' && (
            <div className="booth-fallback-strip">
              <span>Still waiting on {remotePerson}? Snap with all filters right now:</span>
              <button
                type="button"
                className="btn-editorial-quiet"
                onClick={() => enterSoloMode('solo')}
              >
                Take Solo / Dual-Snapshot Mode
              </button>
            </div>
          )}

          <div className="booth-controls-row">
            <button
              type="button"
              className="btn-editorial-quiet"
              onClick={toggleCamera}
              aria-pressed={camPaused}
            >
              {camPaused ? 'Resume camera' : 'Pause camera'}
            </button>
            {soloMode && soloLayout === 'dual' && pose1Url && (
              <button
                type="button"
                className="btn-editorial-quiet"
                onClick={() => {
                  pose1CanvasRef.current = null;
                  setPose1Url(null);
                  onPaperSound?.();
                }}
              >
                Reset Pose 1
              </button>
            )}
            {activeFilter !== 'none' && (
              <button
                type="button"
                className="btn-editorial-quiet"
                onClick={() => handleSelectFilter('none')}
              >
                Clear filter
              </button>
            )}
            <button
              type="button"
              className="btn-editorial-primary booth-shutter-btn"
              onClick={handleStartCountdown}
              disabled={countdown !== null || localStatus === 'error'}
            >
              {shutterLabel}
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
              onClick={() => {
                pose1CanvasRef.current = null;
                setPose1Url(null);
                setCapturedUrl(null);
              }}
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
