"use client";

import { useEffect, useRef } from "react";
import { signatureCatalogue } from "./signature-flavours/catalogue";
import { flavourMenus } from "./custom-cakes/cake-options";

const loopStart = signatureCatalogue.length;
const pixelsPerSecond = 36;

export default function HomeFlavourCarousel() {
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = track.current;
    if (!list) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previousTime = 0;
    let position = list.scrollLeft;

    function animate(time: number) {
      if (!list) return;

      const elapsed = Math.min(time - previousTime, 50);
      previousTime = time;
      const first = list.children[0] as HTMLElement;
      const repeat = list.children[loopStart] as HTMLElement;
      const loopWidth = repeat.offsetLeft - first.offsetLeft;

      if (!loopWidth || document.hidden || list.closest("nav")?.matches(":focus-within")) {
        position = list.scrollLeft;
      } else {
        if (Math.abs(position - list.scrollLeft) > 1) position = list.scrollLeft;
        position = (position + pixelsPerSecond * elapsed / 1000) % loopWidth;
        list.scrollLeft = position;
      }
      frame = requestAnimationFrame(animate);
    }

    function updateMotion() {
      cancelAnimationFrame(frame);
      previousTime = performance.now();
      if (!reducedMotion.matches) frame = requestAnimationFrame(animate);
    }

    updateMotion();
    reducedMotion.addEventListener("change", updateMotion);
    return () => {
      cancelAnimationFrame(frame);
      reducedMotion.removeEventListener("change", updateMotion);
    };
  }, []);

  function moveManually(direction: number) {
    const list = track.current;
    const item = list?.firstElementChild;
    if (!list || !item) return;

    list.scrollBy({
      left: item.getBoundingClientRect().width * direction,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <nav className="home-flavour-carousel" aria-label="Shop signature flavours">
      <button type="button" aria-label="Previous flavour" aria-controls="home-flavour-track" onClick={() => moveManually(-1)}>
        <span aria-hidden="true">&larr;</span>
      </button>
      <ul id="home-flavour-track" ref={track}>
        {[...signatureCatalogue, ...signatureCatalogue].map(([slug], index) => {
          const duplicate = index >= loopStart;
          return (
            <li key={index} aria-hidden={duplicate || undefined} data-repeat={duplicate || undefined}>
              <a href={`/shop/${slug}`} tabIndex={duplicate ? -1 : undefined}>
                {flavourMenus.standard[index % loopStart].name}
              </a>
            </li>
          );
        })}
      </ul>
      <button type="button" aria-label="Next flavour" aria-controls="home-flavour-track" onClick={() => moveManually(1)}>
        <span aria-hidden="true">&rarr;</span>
      </button>
    </nav>
  );
}
