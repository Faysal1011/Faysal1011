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

const STUN_ICE_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
  { urls: 'stun:stun3.l.google.com:19302' },
  { urls: 'stun:stun4.l.google.com:19302' },
  { urls: 'stun:stun.cloudflare.com:3478' },
  { urls: 'stun:openrelay.metered.ca:80' },
];

const FALLBACK_TURN_SERVERS = [
  {
    urls: 'turn:openrelay.metered.ca:80',
    username: 'openrelayproject',
    credential: 'openrelayproject',
  },
  {
    urls: 'turn:openrelay.metered.ca:443',
    username: 'openrelayproject',
    credential: 'openrelayproject',
  },
  {
    urls: 'turn:openrelay.metered.ca:443?transport=tcp',
    username: 'openrelayproject',
    credential: 'openrelayproject',
  },
];

function getPeerIceServers() {
  const servers = [...STUN_ICE_SERVERS];
  const rawTurnUrl = import.meta.env.VITE_TURN_URL;
  if (rawTurnUrl) {
    const turnUrls = rawTurnUrl
      .split(',')
      .map((entry) => entry.trim())
      .filter(Boolean);
    if (turnUrls.length > 0) {
      servers.push({
        urls: turnUrls.length === 1 ? turnUrls[0] : turnUrls,
        username: import.meta.env.VITE_TURN_USERNAME || undefined,
        credential: import.meta.env.VITE_TURN_CREDENTIAL || undefined,
      });
    }
  }
  servers.push(...FALLBACK_TURN_SERVERS);
  return servers;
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
  const [localRetryTick, setLocalRetryTick] = useState(0);
  const [peerRetryTick, setPeerRetryTick] = useState(0);
  const [status, setStatus] = useState('starting'); // starting | waiting | connecting | connected | error
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [micMuted, setMicMuted] = useState(false);
  const [camPaused, setCamPaused] = useState(false);
  const [remoteAudioMuted, setRemoteAudioMuted] = useState(false);
  const [showConnectionInfo, setShowConnectionInfo] = useState(false);
  const [p2pTimedOut, setP2pTimedOut] = useState(false);
  const [soloMode, setSoloMode] = useState(false);
  const [soloLayout, setSoloLayout] = useState('solo'); // 'solo' | 'dual'
  const [pose1Url, setPose1Url] = useState(null);
  const [hostIdConflict, setHostIdConflict] = useState(false);
  const [mediaDebug, setMediaDebug] = useState({
    hasStream: false,
    videoWidth: 0,
    videoHeight: 0,
    readyState: 0,
    paused: true,
    trackState: 'none',
    error: '',
  });
  const [peerDebug, setPeerDebug] = useState({
    peerStatus: 'idle',
    peerId: '',
    iceState: 'new',
    pcState: 'new',
    candidateTypes: '',
    remoteStreamReceived: false,
    remoteWidth: 0,
    remoteHeight: 0,
    error: '',
  });

  const remotePerson = localPerson === 'Maliha' ? 'Faysal' : 'Maliha';
  const remotePersonRef = useRef(remotePerson);
  remotePersonRef.current = remotePerson;
  const roleRef = useRef(role);
  roleRef.current = role;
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
  const pose1CanvasRef = useRef(null);
  const peerRef = useRef(null);
  const callRef = useRef(null);
  const hostUnavailableRetriesRef = useRef(0);
  const timersRef = useRef([]);
  const captureActionRef = useRef(null);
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

  // Callback ref so remoteStreamRef.current attaches immediately when remote <video> mounts
  const attachRemoteVideo = useCallback((node) => {
    remoteVideoRef.current = node;
    if (!node || !remoteStreamRef.current) return;
    node.playsInline = true;
    node.setAttribute('playsinline', '');
    if (node.srcObject !== remoteStreamRef.current) {
      node.srcObject = remoteStreamRef.current;
    }
    node.play?.().catch((playErr) => {
      if (playErr?.name === 'AbortError') return;
      node.muted = true;
      node.setAttribute('muted', '');
      setRemoteAudioMuted(true);
      node.play?.().catch(() => {});
    });
  }, []);

  // Re-attach local & remote streams if returning from Captured Preview ("Retake") or toggling solo mode
  useEffect(() => {
    if (capturedUrl) return;
    if (mediaReady && localVideoRef.current && localStreamRef.current) {
      ensureVideoPlays(localVideoRef.current, localStreamRef.current);
    }
    if (remoteVideoRef.current && remoteStreamRef.current) {
      if (remoteVideoRef.current.srcObject !== remoteStreamRef.current) {
        remoteVideoRef.current.srcObject = remoteStreamRef.current;
      }
      remoteVideoRef.current.playsInline = true;
      remoteVideoRef.current.play?.().catch(() => {});
    }
  }, [capturedUrl, mediaReady, soloMode, soloLayout, pose1Url, ensureVideoPlays]);

  // 10-second P2P fallback timer: surfaces Solo / Dual-Snapshot Mode if P2P takes > 10s
  useEffect(() => {
    if (!active || !mediaReady || status === 'connected') {
      setP2pTimedOut(false);
      return undefined;
    }
    const timeoutId = window.setTimeout(() => {
      setP2pTimedOut(true);
    }, 10000);
    return () => window.clearTimeout(timeoutId);
  }, [active, mediaReady, status, roomCode, role, peerRetryTick]);

  // Auto-return to live duo if partner connects before user snaps any solo/dual pose
  useEffect(() => {
    if (status === 'connected' && soloMode && !pose1Url && !capturedUrl && countdown === null) {
      setSoloMode(false);
    }
  }, [status, soloMode, pose1Url, capturedUrl, countdown]);

  // Cleanly release PeerJS room ID when tab closes or refreshes
  useEffect(() => {
    const handleUnload = () => {
      try {
        callRef.current?.close();
        peerRef.current?.destroy();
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

  // Start local camera & microphone independently once the floral gate is unlocked
  useEffect(() => {
    if (!active) return undefined;
    let isMounted = true;
    setLocalStatus('starting');

    async function initMedia() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (!isMounted) return;
        const msg = 'Camera access requires a secure HTTPS connection in Chrome.';
        setLocalStatus('error');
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
          console.warn('[PhotoBooth/Local] Primary getUserMedia failed, retrying video-only:', primaryErr);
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
      setLocalStatus('starting');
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
  }, [active, localRetryTick, ensureVideoPlays, syncLocalVideoMetrics]);

  // Initialize PeerJS host or connect as guest once local stream is ready
  useEffect(() => {
    if (!active || !mediaReady || !localStreamRef.current) return undefined;

    callRef.current?.close();
    callRef.current = null;
    peerRef.current?.destroy();
    remoteStreamRef.current = null;
    setHostIdConflict(false);

    let retryTimer = null;
    let iceStuckTimer = null;
    let keepaliveTimer = null;
    let disposed = false;
    const pcListeners = [];

    const clearCallTimers = () => {
      if (retryTimer) {
        window.clearTimeout(retryTimer);
        retryTimer = null;
      }
      if (iceStuckTimer) {
        window.clearTimeout(iceStuckTimer);
        iceStuckTimer = null;
      }
    };

    const cleanupPcListeners = () => {
      while (pcListeners.length > 0) {
        const { pc, event, fn } = pcListeners.pop();
        pc?.removeEventListener?.(event, fn);
      }
    };

    const peerId = role === 'host' ? roomCode : undefined;
    const iceServers = getPeerIceServers();
    setPeerDebug({
      peerStatus: 'initializing',
      peerId: peerId || '(auto)',
      iceState: 'new',
      pcState: 'new',
      candidateTypes: '',
      remoteStreamReceived: false,
      remoteWidth: 0,
      remoteHeight: 0,
      error: '',
    });

    const peer = new Peer(peerId, {
      debug: 1,
      config: {
        iceServers,
        iceCandidatePoolSize: 10,
      },
    });
    peerRef.current = peer;

    // Keep host signaling socket alive and ready to answer incoming guest calls
    if (role === 'host') {
      keepaliveTimer = window.setInterval(() => {
        if (disposed || peer.destroyed) return;
        if (peer.disconnected) {
          try {
            peer.reconnect();
          } catch {
            // handled by peer.on('error')
          }
        }
      }, 5000);
    }

    const attachRemoteStream = (remoteStream) => {
      if (disposed) return;
      clearCallTimers();
      remoteStreamRef.current = remoteStream;
      setPeerDebug((prev) => ({
        ...prev,
        peerStatus: 'connected',
        remoteStreamReceived: true,
        error: '',
      }));
      if (remoteVideoRef.current) {
        const remoteEl = remoteVideoRef.current;
        remoteEl.playsInline = true;
        remoteEl.setAttribute('playsinline', '');
        if (remoteEl.srcObject !== remoteStream) {
          remoteEl.srcObject = remoteStream;
        }
        remoteEl.play?.().catch((playErr) => {
          if (playErr?.name === 'AbortError') return;
          console.warn('[PhotoBooth/WebRTC] Unmuted remote play blocked, falling back to muted video:', playErr);
          remoteEl.muted = true;
          remoteEl.setAttribute('muted', '');
          setRemoteAudioMuted(true);
          remoteEl.play?.().catch(() => {});
        });
      }
      setErrorMsg('');
      setStatus('connected');
      soundCallbacksRef.current.onChimeSound?.(659.25);
    };

    const monitorPeerConnection = (call) => {
      const pc = call?.peerConnection;
      if (!pc || pc.__ttwkMonitored) return;
      pc.__ttwkMonitored = true;
      const seenCandidates = new Set();

      const syncStates = () => {
        if (disposed || callRef.current !== call) return;
        const ice = pc.iceConnectionState || 'new';
        const conn = pc.connectionState || 'new';
        const hasRemoteAnswer = Boolean(pc.currentRemoteDescription);
        console.info(`[PhotoBooth/WebRTC] ICE=${ice}, PC=${conn}`);
        setPeerDebug((prev) => ({
          ...prev,
          iceState: ice,
          pcState: conn,
        }));

        // Host answered and ICE negotiation has started — stop awaiting-answer retries
        if ((ice !== 'new' || hasRemoteAnswer) && retryTimer) {
          window.clearTimeout(retryTimer);
          retryTimer = null;
        }

        if (ice === 'failed' || conn === 'failed') {
          const natMsg =
            'Cross-network P2P stalled (ICE failed). Try Reconnect peer or switch to Solo / Dual-Snapshot Mode.';
          setPeerDebug((prev) => ({
            ...prev,
            peerStatus: 'ice-failed',
            error: `ICE=${ice} / PC=${conn}`,
          }));
          setErrorMsg(natMsg);
        } else if (ice === 'disconnected') {
          setPeerDebug((prev) => ({
            ...prev,
            peerStatus: 'ice-disconnected',
            error: 'ICE disconnected — waiting for recovery',
          }));
        } else if (ice === 'connected' || ice === 'completed') {
          setPeerDebug((prev) => ({
            ...prev,
            peerStatus: prev.remoteStreamReceived ? 'connected' : 'ice-connected',
            error: '',
          }));
          setErrorMsg('');
        }
      };

      const onCandidate = (ev) => {
        if (disposed || callRef.current !== call) return;
        if (!ev.candidate) {
          console.info(
            `[PhotoBooth/WebRTC] ICE gathering complete; candidates: ${Array.from(seenCandidates).join(',') || 'none'}`
          );
          return;
        }
        const typeMatch = / typ (\w+)/.exec(ev.candidate.candidate || '');
        const candType = ev.candidate.type || (typeMatch ? typeMatch[1] : '');
        if (candType && !seenCandidates.has(candType)) {
          seenCandidates.add(candType);
          setPeerDebug((prev) => ({
            ...prev,
            candidateTypes: Array.from(seenCandidates).join(','),
          }));
        }
      };

      pc.addEventListener('iceconnectionstatechange', syncStates);
      pc.addEventListener('connectionstatechange', syncStates);
      pc.addEventListener('signalingstatechange', syncStates);
      pc.addEventListener('icecandidate', onCandidate);
      pcListeners.push(
        { pc, event: 'iceconnectionstatechange', fn: syncStates },
        { pc, event: 'connectionstatechange', fn: syncStates },
        { pc, event: 'signalingstatechange', fn: syncStates },
        { pc, event: 'icecandidate', fn: onCandidate }
      );
      syncStates();
    };

    const attachCallHandlers = (call, directionLabel) => {
      cleanupPcListeners();
      const prevCall = callRef.current;
      callRef.current = call;
      if (prevCall && prevCall !== call) {
        try {
          prevCall.close();
        } catch {
          // ignore close errors on replaced call
        }
      }
      monitorPeerConnection(call);

      if (iceStuckTimer) window.clearTimeout(iceStuckTimer);
      iceStuckTimer = window.setTimeout(() => {
        if (disposed || callRef.current !== call || remoteStreamRef.current) return;
        const iceNow = call.peerConnection?.iceConnectionState || 'new';
        const pcNow = call.peerConnection?.connectionState || 'new';
        const stuckMsg = `P2P negotiation is taking longer than usual (ICE: ${iceNow}, PC: ${pcNow}). You can keep waiting or use Solo / Dual-Snapshot Mode below.`;
        console.warn('[PhotoBooth/WebRTC]', stuckMsg);
        setPeerDebug((prev) => ({
          ...prev,
          iceState: iceNow,
          pcState: pcNow,
          error: prev.error || `Negotiation slow (ICE=${iceNow})`,
        }));
      }, 12000);

      call.on('stream', (stream) => {
        if (disposed || callRef.current !== call) return;
        console.info(`[PhotoBooth/PeerJS] Received remote stream via ${directionLabel}`);
        attachRemoteStream(stream);
      });

      call.on('iceStateChanged', (iceState) => {
        if (disposed || callRef.current !== call) return;
        monitorPeerConnection(call);
        setPeerDebug((prev) => ({ ...prev, iceState }));
      });

      call.on('close', () => {
        if (disposed || callRef.current !== call) return;
        console.info('[PhotoBooth/PeerJS] Call closed');
        clearCallTimers();
        remoteStreamRef.current = null;
        setRemoteAudioMuted(false);
        setStatus(role === 'guest' ? 'connecting' : 'waiting');
        setPeerDebug((prev) => ({
          ...prev,
          peerStatus: 'closed',
          remoteStreamReceived: false,
          remoteWidth: 0,
          remoteHeight: 0,
        }));
        if (role === 'guest' && !disposed) {
          retryTimer = window.setTimeout(callHostRoom, 3000);
        }
      });

      call.on('error', (callErr) => {
        if (disposed || callRef.current !== call) return;
        const msg = callErr?.message || callErr?.type || 'Call error';
        console.error('[PhotoBooth/PeerJS] Call error:', callErr);
        setPeerDebug((prev) => ({
          ...prev,
          peerStatus: 'call-error',
          error: msg,
        }));
        setErrorMsg(`WebRTC call error: ${msg}`);
      });
    };

    function callHostRoom() {
      if (disposed || peer.destroyed || !localStreamRef.current) return;
      if (peer.disconnected) {
        try {
          peer.reconnect();
        } catch {
          // error handler will surface
        }
        return;
      }

      clearCallTimers();
      setStatus('connecting');
      setPeerDebug((prev) => ({
        ...prev,
        peerStatus: `calling ${roomCode}`,
        iceState: 'new',
        pcState: 'new',
        error: '',
      }));
      console.info(`[PhotoBooth/PeerJS] Calling host room ${roomCode}`);
      const call = peer.call(roomCode, localStreamRef.current);
      if (!call) {
        setPeerDebug((prev) => ({
          ...prev,
          peerStatus: 'call-failed',
          error: 'peer.call() returned null',
        }));
        retryTimer = window.setTimeout(callHostRoom, 3000);
        return;
      }
      attachCallHandlers(call, 'outgoing');

      // Retry every 3s if host hasn't answered yet instead of stalling on ICE=new
      retryTimer = window.setTimeout(() => {
        if (disposed || callRef.current !== call || remoteStreamRef.current) return;
        const pc = call.peerConnection;
        const iceNow = pc?.iceConnectionState || 'new';
        const hasRemoteAnswer = Boolean(pc?.currentRemoteDescription);
        if (iceNow === 'new' && !hasRemoteAnswer) {
          console.info(
            `[PhotoBooth/PeerJS] Host ${roomCode} hasn't answered yet (ICE=${iceNow}) — retrying call`
          );
          callHostRoom();
        }
      }, 3000);
    }

    peer.on('open', (assignedId) => {
      if (disposed) return;
      hostUnavailableRetriesRef.current = 0;
      setHostIdConflict(false);
      console.info(`[PhotoBooth/PeerJS] Signaling open as ${assignedId} (role=${role})`);
      setPeerDebug((prev) => ({
        ...prev,
        peerId: assignedId,
        peerStatus: role === 'guest' ? 'open-calling' : 'open-waiting',
        error: '',
      }));
      if (role === 'guest' && roomCode) {
        callHostRoom();
      } else {
        setErrorMsg('');
        setStatus('waiting');
      }
    });

    peer.on('call', (incomingCall) => {
      if (disposed) return;
      console.info(`[PhotoBooth/PeerJS] Answering incoming call from ${incomingCall.peer}`);
      setPeerDebug((prev) => ({
        ...prev,
        peerStatus: 'answering',
        error: '',
      }));
      incomingCall.answer(localStreamRef.current);
      attachCallHandlers(incomingCall, 'incoming');
    });

    peer.on('disconnected', () => {
      if (disposed || peer.destroyed) return;
      console.warn('[PhotoBooth/PeerJS] Signaling server disconnected; attempting reconnect');
      setPeerDebug((prev) => ({
        ...prev,
        peerStatus: 'signaling-disconnected',
        error: 'Signaling server disconnected — reconnecting…',
      }));
      try {
        peer.reconnect();
      } catch {
        // peer.on('error') will report if reconnect fails
      }
    });

    peer.on('error', (err) => {
      if (disposed) return;
      const errDetail = `${err?.type || 'peer-error'}: ${err?.message || 'Unknown PeerJS error'}`;
      console.error('[PhotoBooth/PeerJS] Error:', err);
      if (err.type === 'unavailable-id') {
        if (role === 'host' && hostUnavailableRetriesRef.current < 3) {
          hostUnavailableRetriesRef.current += 1;
          setPeerDebug((prev) => ({
            ...prev,
            peerStatus: `host-id-busy (retry ${hostUnavailableRetriesRef.current}/3)`,
            error: `Room ${roomCode} busy — retrying host registration…`,
          }));
          if (retryTimer) window.clearTimeout(retryTimer);
          retryTimer = window.setTimeout(() => {
            if (!disposed) setPeerRetryTick((n) => n + 1);
          }, 2500);
        } else {
          setHostIdConflict(true);
          setPeerDebug((prev) => ({
            ...prev,
            peerStatus: 'unavailable-id',
            error: `Room ${roomCode} is already registered on signaling`,
          }));
          setErrorMsg(`Room ${roomCode} is already active in another window.`);
        }
      } else if (err.type === 'peer-unavailable') {
        setPeerDebug((prev) => ({
          ...prev,
          peerStatus: 'peer-unavailable',
          error: `Host ${roomCode} not ready yet (retrying every 3s)`,
        }));
        if (role === 'guest' && !disposed && !remoteStreamRef.current) {
          if (retryTimer) window.clearTimeout(retryTimer);
          retryTimer = window.setTimeout(callHostRoom, 3000);
        }
      } else {
        setPeerDebug((prev) => ({
          ...prev,
          peerStatus: `error (${err.type || 'unknown'})`,
          error: errDetail,
        }));
        setErrorMsg(
          err.type === 'network' || err.type === 'server-error' || err.type === 'socket-error'
            ? `Signaling connection interrupted (${err.type}). Check your network or click Reconnect peer.`
            : `PeerJS error (${errDetail}).`
        );
      }
    });

    return () => {
      disposed = true;
      clearCallTimers();
      if (keepaliveTimer) window.clearInterval(keepaliveTimer);
      cleanupPcListeners();
      callRef.current?.close();
      callRef.current = null;
      peer.destroy();
    };
  }, [active, mediaReady, role, roomCode, peerRetryTick]);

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
        videoSource: remoteVideoRef.current,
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
      captureActionRef.current?.();
      const t4 = window.setTimeout(() => setFlashActive(false), 320);
      timersRef.current.push(t4);
    }, 2700);

    timersRef.current.push(t1, t2, t3);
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
          <button
            type="button"
            className="booth-conn-info-toggle"
            aria-expanded={showConnectionInfo}
            onClick={() => setShowConnectionInfo((v) => !v)}
          >
            {showConnectionInfo ? 'Hide connection info' : 'Connection info'}
          </button>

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

      {remoteAudioMuted && status === 'connected' && !soloMode && (
        <div className="booth-inline-banner">
          <span>Partner audio was muted by browser autoplay policy.</span>
          <button
            type="button"
            className="btn-editorial-quiet"
            onClick={() => {
              if (remoteVideoRef.current) {
                remoteVideoRef.current.muted = false;
                remoteVideoRef.current.removeAttribute('muted');
                remoteVideoRef.current.play?.().catch(() => {});
              }
              setRemoteAudioMuted(false);
            }}
          >
            Unmute partner audio
          </button>
        </div>
      )}

      {(errorMsg || mediaDebug.error || hostIdConflict) && (
        <div className="booth-error-note" role="alert">
          <span>{mediaDebug.error ? `Local camera: ${mediaDebug.error}` : errorMsg}</span>
          {hostIdConflict && (
            <div className="booth-error-actions">
              <button
                type="button"
                className="booth-debug-btn"
                onClick={() => {
                  const freshCode = generateRoomCode();
                  setHostIdConflict(false);
                  setErrorMsg('');
                  setRoomCode(freshCode);
                  setRole('host');
                  onPaperSound?.();
                }}
              >
                Create new room
              </button>
              <button
                type="button"
                className="booth-debug-btn"
                onClick={() => {
                  setHostIdConflict(false);
                  setErrorMsg('');
                  setRole('guest');
                  setStatus('connecting');
                  onPaperSound?.();
                }}
              >
                Join {roomCode} as guest
              </button>
            </div>
          )}
        </div>
      )}

      {showConnectionInfo && (
        <div className="booth-debug-readout" aria-live="polite">
          <div className="booth-debug-row">
            <span>
              <strong>Local stream:</strong> active={String(mediaReady && mediaDebug.hasStream)}
            </span>
            <span>
              <strong>video:</strong> {mediaDebug.videoWidth}×{mediaDebug.videoHeight} (rs:{mediaDebug.readyState}, paused:{String(mediaDebug.paused)}, track:{mediaDebug.trackState})
            </span>
            {mediaDebug.error && (
              <span className="booth-debug-err">
                <strong>local err:</strong> {mediaDebug.error}
              </span>
            )}
          </div>
          <div className="booth-debug-row">
            <span>
              <strong>PeerJS:</strong> role={role}, status={peerDebug.peerStatus}, ice={peerDebug.iceState}, pc={peerDebug.pcState}
            </span>
            <span>
              <strong>cands:</strong> {peerDebug.candidateTypes || 'none'}
            </span>
            <span>
              <strong>Remote stream:</strong> {String(peerDebug.remoteStreamReceived)} ({peerDebug.remoteWidth}×{peerDebug.remoteHeight})
            </span>
            {peerDebug.error && (
              <span className="booth-debug-err">
                <strong>peer err:</strong> {peerDebug.error}
              </span>
            )}
          </div>
          <div className="booth-debug-actions">
            <button
              type="button"
              className="booth-debug-btn"
              onClick={() => setLocalRetryTick((n) => n + 1)}
            >
              Retry camera
            </button>
            {mediaReady && (
              <button
                type="button"
                className="booth-debug-btn"
                onClick={() => setPeerRetryTick((n) => n + 1)}
              >
                Reconnect peer
              </button>
            )}
            {remoteAudioMuted && (
              <button
                type="button"
                className="booth-debug-btn"
                onClick={() => {
                  if (remoteVideoRef.current) {
                    remoteVideoRef.current.muted = false;
                    remoteVideoRef.current.removeAttribute('muted');
                    remoteVideoRef.current.play?.().catch(() => {});
                  }
                  setRemoteAudioMuted(false);
                }}
              >
                Unmute partner audio
              </button>
            )}
          </div>
        </div>
      )}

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
                    } else {
                      syncLocalVideoMetrics(e.currentTarget);
                    }
                  }}
                  onPlaying={(e) => syncLocalVideoMetrics(e.currentTarget)}
                  onResize={(e) => syncLocalVideoMetrics(e.currentTarget)}
                  onPause={(e) => syncLocalVideoMetrics(e.currentTarget)}
                  onError={(e) => {
                    const vErr = e.currentTarget.error;
                    setMediaDebug((prev) => ({
                      ...prev,
                      error: vErr
                        ? `VideoError(${vErr.code}): ${vErr.message || 'playback failed'}`
                        : 'VideoElementError',
                    }));
                  }}
                />
              )}
              {localStatus !== 'ready' && (
                <div className="booth-waiting-overlay">
                  <LotusSealIcon size={24} />
                  <p>
                    {localStatus === 'error'
                      ? mediaDebug.error || 'Camera unavailable.'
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
                    <video
                      ref={attachRemoteVideo}
                      autoPlay
                      playsInline
                      className="booth-video mirrored"
                      onLoadedMetadata={(e) => {
                        const el = e.currentTarget;
                        setPeerDebug((prev) => ({
                          ...prev,
                          remoteWidth: el.videoWidth || 0,
                          remoteHeight: el.videoHeight || 0,
                        }));
                      }}
                      onPlaying={(e) => {
                        const el = e.currentTarget;
                        setPeerDebug((prev) => ({
                          ...prev,
                          remoteWidth: el.videoWidth || 0,
                          remoteHeight: el.videoHeight || 0,
                        }));
                      }}
                      onResize={(e) => {
                        const el = e.currentTarget;
                        setPeerDebug((prev) => ({
                          ...prev,
                          remoteWidth: el.videoWidth || 0,
                          remoteHeight: el.videoHeight || 0,
                        }));
                      }}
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
                        {p2pTimedOut && localStatus === 'ready' && (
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

          {!soloMode && p2pTimedOut && status !== 'connected' && localStatus === 'ready' && (
            <div className="booth-fallback-strip">
              <span>Still waiting on P2P? Snap with all filters right now:</span>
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
