"use client";

import { useEffect, useRef, useState } from "react";

// Reflect each edge into the margin of a small canvas behind the player.
function paintBleed(canvas: HTMLCanvasElement | null, source: HTMLImageElement | HTMLVideoElement) {
  const context = canvas?.getContext("2d");
  if (!context) return;
  const width = source instanceof HTMLVideoElement ? source.videoWidth : source.naturalWidth;
  const height = source instanceof HTMLVideoElement ? source.videoHeight : source.naturalHeight;
  if (!width || !height) return;
  const crop = height * 9 / 16;
  for (const x of [-1, 0, 1]) {
    for (const y of [-1, 0, 1]) {
      context.setTransform(x ? -1 : 1, 0, 0, y ? -1 : 1, x > 0 ? 78 : 6, y > 0 ? 136 : 8);
      context.drawImage(source, (width - crop) / 2, 0, crop, height, 0, 0, 36, 64);
    }
  }
}

export default function StoryFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const bleed = useRef<HTMLCanvasElement>(null);
  const poster = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!started && poster.current?.complete) paintBleed(bleed.current, poster.current);
  }, [started]);

  function playFilm() {
    setStarted(true);
    // Keep native controls available if playback is blocked.
    void video.current?.play().catch(() => {});
  }

  return (
    <div className="story-film">
      <canvas className="story-bleed" ref={bleed} width={48} height={80} aria-hidden="true" />
      <div className="story-reel">
        <video
          ref={video}
          hidden={!started}
          aria-label="Lewa’s interview with on-screen captions"
          src="/Video/About/akara.mp4"
          poster="/Video/About/akara-storefront.webp"
          controls
          playsInline
          preload="none"
          onPlay={(event) => event.currentTarget.focus({ preventScroll: true })}
          onTimeUpdate={({ currentTarget }) => {
            if (started && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              paintBleed(bleed.current, currentTarget);
            }
          }}
          onEnded={() => setStarted(false)}
        />
        {!started && (
          <button type="button" aria-label="Play Lewa’s interview" onClick={playFilm}>
            <img ref={poster} onLoad={(event) => paintBleed(bleed.current, event.currentTarget)} src="/Video/About/akara-storefront.webp" width={720} height={946} alt="" fetchPriority="high" />
            <time dateTime="PT2M15S">2:15</time>
            <span>
              <svg aria-hidden="true" viewBox="0 0 16 16" width="26" height="26">
                <path d="M3 1 15 8 3 15Z" fill="currentColor" />
              </svg>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
