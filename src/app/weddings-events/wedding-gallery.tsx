"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { photos } from "./photos";

const gridSize = 6;
const slots = Array.from({ length: gridSize }, (_, index) => index);
const wrap = (index: number) => (index + photos.length) % photos.length;

function GalleryLabel() {
  return <>
    <svg aria-hidden="true" width="32" height="12" viewBox="0 0 32 12" fill="none" stroke="currentColor" strokeWidth="1.35">
      <path d="M31 6H1.5M7 1 1.5 6 7 11" />
    </svg>
    Gallery
  </>;
}

export default function WeddingGallery() {
  const [round, setRound] = useState(0);
  const start = wrap(round * gridSize);
  const [paused, setPaused] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const tab = useRef<HTMLButtonElement>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; travel: number; moving: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [selected, setSelected] = useState<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused || expanded || selected !== null) return;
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
  }, [paused, expanded, selected, start]);

  useEffect(() => {
    if (selected === null) return;
    if (!dialog.current?.open) dialog.current?.showModal();
    strip.current?.children[selected]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [selected]);

  function positionHandle() {
    const top = tab.current!.getBoundingClientRect().top;
    drawer.current!.style.setProperty("--handle-top", `${Math.max(12, Math.min(top, window.innerHeight - 176))}px`);
  }

  function openGallery() {
    positionHandle();
    setExpanded(true);
    drawer.current?.showModal();
    scrollArea.current?.scrollTo(0, 0);
  }

  function beginDrag(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0 || selected !== null) return;
    suppressClick.current = false;
    const target = event.target as HTMLElement;
    if (!target.closest(".wedding-tab, .wedding-grid, .wedding-drawer-scroll")) return;
    const edge = tab.current!.getBoundingClientRect().right;
    const travel = edge - (window.innerWidth >= 1024 ? window.innerWidth * .08 : 44);
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, travel, moving: false };
    if (!expanded) positionHandle();
    (target.closest("button") ?? target).setPointerCapture(event.pointerId);
  }

  function moveDrag(event: PointerEvent<HTMLElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    const dx = event.clientX - gesture.x;
    if (!gesture.moving) {
      if (Math.abs(dx) < 7) return;
      if (Math.abs(dx) < Math.abs(event.clientY - gesture.y)) {
        drag.current = null;
        return;
      }
      gesture.moving = true;
      suppressClick.current = true;
      if (!expanded) scrollArea.current?.scrollTo(0, 0);
    }
    const offset = Math.min(gesture.travel, Math.max(0, (expanded ? 0 : gesture.travel) + dx));
    drawer.current!.style.setProperty("--drag-offset", `${offset}px`);
    drawer.current!.toggleAttribute("data-dragging", true);
  }

  function finishDrag(event: PointerEvent<HTMLElement>) {
    const gesture = drag.current;
    if (!gesture || gesture.id !== event.pointerId) return;
    drag.current = null;
    if (!gesture.moving) return;
    const distance = (event.clientX - gesture.x) * (expanded ? 1 : -1);
    if (event.type === "pointerup" && distance > Math.min(64, gesture.travel * .2)) {
      if (expanded) drawer.current?.close();
      else openGallery();
    }
    drawer.current?.removeAttribute("data-dragging");
    drawer.current?.style.removeProperty("--drag-offset");
  }

  return (
    <section className="wedding-gallery" aria-label="Wedding and celebration cake gallery"
      onPointerDown={beginDrag} onPointerMove={moveDrag} onPointerUp={finishDrag} onPointerCancel={finishDrag}
      onClickCapture={event => {
        if (suppressClick.current && event.detail > 0) {
          event.stopPropagation();
          suppressClick.current = false;
        }
      }}>
      <button ref={tab} type="button" className="wedding-tab" aria-haspopup="dialog" aria-controls="wedding-drawer"
        aria-expanded={expanded} onClick={openGallery}>
        <GalleryLabel />
      </button>
      <h2>Gallery</h2>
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
        <button type="button" className="wedding-view" aria-haspopup="dialog" onClick={openGallery}>
          View Full Gallery <span aria-hidden="true">→</span>
        </button>
      </div>
      <dialog ref={drawer} id="wedding-drawer" className="wedding-drawer" aria-labelledby="wedding-drawer-title"
        onClose={() => setExpanded(false)}
        onClick={event => {
          if (event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) {
            event.currentTarget.close();
          }
        }}>
        <button type="button" className="wedding-tab wedding-return" aria-label="Close gallery" onClick={() => drawer.current?.close()}>
          <GalleryLabel />
        </button>
        <div ref={scrollArea} className="wedding-drawer-scroll">
        <div className="wedding-drawer-bar">
          <h2 id="wedding-drawer-title">Gallery</h2>
          <button type="button" onClick={() => drawer.current?.close()}>
            Back to enquiry <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="wedding-grid wedding-collection">
          {photos.map((photo, index) => (
            <button key={photo.full} type="button" aria-haspopup="dialog" onClick={() => setSelected(index)}>
              <Image src={photo.thumbnail} alt={photo.alt} fill unoptimized />
            </button>
          ))}
        </div>
        </div>
      </dialog>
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
