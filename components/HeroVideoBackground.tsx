'use client';

import { useEffect, useRef, useState } from 'react';

/*
 * Full-bleed, muted, endlessly looping YouTube background.
 *
 * - Uses the YouTube IFrame Player API on the privacy-enhanced host.
 * - The iframe never receives pointer events, so it cannot be paused,
 *   seeked or hovered; it is also hidden from assistive tech.
 * - The video layer stays invisible until playback has actually started,
 *   so the fallback (whatever is rendered underneath) shows if autoplay is
 *   blocked, the API fails to load, or the user prefers reduced motion.
 * - Restarts slightly before the end so YouTube's end screen never appears.
 */

type YTPlayer = {
  playVideo: () => void;
  mute: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  // Undocumented but long-standing; used to switch off auto-captions.
  unloadModule?: (name: string) => void;
  destroy: () => void;
};

type YTNamespace = {
  Player: new (
    el: HTMLElement,
    options: {
      host?: string;
      videoId: string;
      width?: string;
      height?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (e: { target: YTPlayer }) => void;
        onStateChange?: (e: { data: number; target: YTPlayer }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayer;
  PlayerState: { ENDED: 0; PLAYING: 1; PAUSED: 2; BUFFERING: 3; CUED: 5 };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;

  apiPromise = new Promise((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (window.YT) resolve(window.YT);
    };

    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = () => {
      apiPromise = null;
      reject(new Error('YouTube IFrame API failed to load'));
    };
    document.head.appendChild(script);
  });

  return apiPromise;
}

// Restart this many seconds before the end so the end screen never renders.
const END_GUARD_SECONDS = 0.6;

type Props = {
  videoId: string;
  /**
   * Aspect ratio of the actual picture. YouTube letterboxes footage that is
   * wider than 16:9 inside its 16:9 player; passing the real ratio crops the
   * bars away so the picture itself covers the hero.
   */
  contentAspect?: number;
};

export default function HeroVideoBackground({ videoId, contentAspect = 16 / 9 }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const START_AT_SECONDS = 16;

    let player: YTPlayer | null = null;
    let cancelled = false;
    let loopTimer: number | undefined;
    let revealTimer: number | undefined;

    const restart = () => {
      if (!player) return;
      player.seekTo(START_AT_SECONDS, true);
      player.playVideo();
    };

    const onVisibility = () => {
      if (document.visibilityState === 'visible' && player) player.playVideo();
    };

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled) return;

        // YouTube replaces this node with its iframe; keep it outside React's tree.
        const target = document.createElement('div');
        container.appendChild(target);

        player = new YT.Player(target, {
          host: 'https://www.youtube-nocookie.com',
          videoId,
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            loop: 1,
            playlist: videoId,
            playsinline: 1,
            disablekb: 1,
            modestbranding: 1,
            rel: 0,
            fs: 0,
            iv_load_policy: 3,
            cc_load_policy: 0,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: ({ target }) => {
              target.mute();
              target.seekTo(START_AT_SECONDS, true);
              target.playVideo();
            },
            onStateChange: ({ data, target }) => {
              if (data === YT.PlayerState.PLAYING) {
                try {
                  target.unloadModule?.('captions');
                  target.unloadModule?.('cc');
                } catch {
                  /* captions module not present */
                }
                // Short delay hides YouTube's brief title flash on first frame.
                window.clearTimeout(revealTimer);
                revealTimer = window.setTimeout(() => !cancelled && setVisible(true), 400);
              } else if (data === YT.PlayerState.ENDED) {
                restart();
              } else if (data === YT.PlayerState.PAUSED) {
                // Nothing in the UI can pause it; the browser did. Resume.
                target.playVideo();
              }
            },
            onError: () => !cancelled && setVisible(false),
          },
        });

        // Seamless loop: jump back just before the end screen would appear.
        loopTimer = window.setInterval(() => {
          if (!player || typeof player.getDuration !== 'function') return;
          const duration = player.getDuration();
          if (duration > 0 && player.getCurrentTime() >= duration - END_GUARD_SECONDS) {
            restart();
          }
        }, 250);

        document.addEventListener('visibilitychange', onVisibility);
      })
      .catch(() => {
        // Fallback background stays visible.
      });

    return () => {
      cancelled = true;
      window.clearInterval(loopTimer);
      window.clearTimeout(revealTimer);
      document.removeEventListener('visibilitychange', onVisibility);
      player?.destroy();
      container.replaceChildren();
    };
  }, [videoId]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 select-none overflow-hidden transition-opacity duration-1000 ease-out"
      style={{ opacity: visible ? 1 : 0, containerType: 'size' }}
    >
      {/* 16:9 player box sized so its picture area (contentAspect) always covers
          the container — the object-fit: cover equivalent. A small extra scale
          pushes YouTube's edge overlays outside the visible frame. */}
      <div
        ref={mountRef}
        className="absolute left-1/2 top-1/2 [&>*]:block [&>*]:h-full [&>*]:w-full"
        style={{
          width: `max(100cqw, ${contentAspect * 100}cqh)`,
          height: `max(56.25cqw, ${contentAspect * 56.25}cqh)`,
          transform: 'translate(-50%, -50%) scale(1.08)',
        }}
      />
    </div>
  );
}
