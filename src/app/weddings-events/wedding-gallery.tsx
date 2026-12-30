"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { photos } from "./photos";

const gridSize = 9;
const slots = Array.from({ length: gridSize }, (_, index) => index);
const wrap = (index: number) => (index + photos.length) % photos.length;

export default function WeddingGallery() {
  const [round, setRound] = useState(0);
  const start = wrap(round * gridSize);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused || selected !== null) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;
    let cancelled = false;
    const next = wrap(start + gridSize);

    // Keep the previous set intact until every incoming thumbnail is ready.
    async function advance() {
      try {
        await Promise.all(slots.map(slot => {
          const image = new window.Image();
          image.src = photos[wrap(next + slot)].thumbnail;
          return image.decode();
        }));
        if (!cancelled && visible && !document.hidden && !motion.matches) setRound(value => value + 1);
      } catch {
        if (!cancelled) schedule();
      }
    }

    function schedule() {
      window.clearTimeout(timer);
      if (visible && !document.hidden && !motion.matches) {
        timer = window.setTimeout(advance, 6500);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(grid.current!);
    motion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      cancelled = true;
      observer.disconnect();
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
      window.clearTimeout(timer);
    };
  }, [paused, selected, start]);

  useEffect(() => {
    if (selected === null) return;
    dialog.current?.showModal();
    strip.current?.children[selected]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [selected]);

  return (
    <section className="wedding-gallery" aria-label="Wedding and celebration cake gallery">
      <div className="wedding-grid" ref={grid} onFocus={event => {
        if (event.target.matches(":focus-visible")) setPaused(true);
      }} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}>
        {slots.map(slot => {
          const index = wrap(start + slot);
          const photo = photos[index];
          return (
            <button key={slot} type="button" aria-haspopup="dialog" onClick={() => setSelected(index)}>
              <Image src={photo.thumbnail} alt={photo.alt} fill unoptimized loading="eager" />
              {round > 0 && (
                <Image key={start} className="wedding-outgoing" src={photos[wrap(index - gridSize)].thumbnail}
                  alt="" fill unoptimized loading="eager" />
              )}
            </button>
          );
        })}
      </div>
      <div className="wedding-gallery-actions">
        <button type="button" className="wedding-view" aria-haspopup="dialog" onClick={() => setSelected(start)}>
          View Full Gallery <span aria-hidden="true">→</span>
        </button>
      </div>
      <dialog ref={dialog} className="wedding-viewer" aria-label="Full cake gallery"
        onClose={() => setSelected(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (selected === null) return;
          if (event.key === "ArrowLeft") setSelected(wrap(selected - 1));
          if (event.key === "ArrowRight") setSelected(wrap(selected + 1));
        }}>
        {selected !== null && (
          <div className="wedding-viewer-inner">
            <div className="wedding-viewer-controls">
              <button type="button" aria-label="Previous photo" onClick={() => setSelected(wrap(selected - 1))}>←</button>
              <span aria-live="polite">{selected + 1} / {photos.length}</span>
              <button type="button" aria-label="Next photo" onClick={() => setSelected(wrap(selected + 1))}>→</button>
              <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()}>×</button>
            </div>
            <div className="wedding-viewer-photo">
              <Image key={selected} src={photos[selected].full} alt={photos[selected].alt} unoptimized fill loading="eager" />
            </div>
            <div className="wedding-strip" ref={strip}>
              {photos.map((photo, index) => (
                <button key={photo.full} type="button" aria-current={selected === index ? "true" : undefined}
                  tabIndex={selected === index ? 0 : -1} onClick={() => setSelected(index)}>
                  <Image src={photo.thumbnail} alt={photo.alt} width={56} height={56} unoptimized />
                </button>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
