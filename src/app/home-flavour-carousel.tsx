"use client";

import { useEffect, useRef } from "react";
import { signatureCatalogue } from "./signature-flavours/catalogue";
import { flavourMenus } from "./custom-cakes/cake-options";

const loopStart = signatureCatalogue.length;
const pixelsPerSecond = 54;

export default function HomeFlavourCarousel() {
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = track.current;
    if (!list) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canHover = window.matchMedia("(hover: hover)");
    let frame = 0;
    let previousTime = 0;
    let scrollLeft = list.scrollLeft;
    let position = scrollLeft;
    let resumeAt = 0;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(list);

    function pauseForInteraction() {
      resumeAt = performance.now() + 4000;
    }

    function animate(time: number) {
      if (!list) return;

      const elapsed = Math.min(time - previousTime, 50);
      previousTime = time;
      const first = list.children[0] as HTMLElement;
      const repeat = list.children[loopStart] as HTMLElement;
      const loopWidth = repeat.offsetLeft - first.offsetLeft;

      if (list.scrollLeft !== scrollLeft) {
        scrollLeft = list.scrollLeft;
        position = scrollLeft;
        pauseForInteraction();
      }
      if (loopWidth && visible && !document.hidden && time >= resumeAt &&
          !list.matches(":focus-within") &&
          !(canHover.matches && list.matches(":hover")) && !list.matches(":active")) {
        // Advancing the viewport to the right moves the flavour names to the left.
        const distance = pixelsPerSecond * elapsed / 1000;
        position = (position + distance) % loopWidth;
        list.scrollTo({ left: position, behavior: "instant" });
        scrollLeft = list.scrollLeft;
      }
      frame = requestAnimationFrame(animate);
    }

    function updateMotion() {
      cancelAnimationFrame(frame);
      previousTime = performance.now();
      if (!reducedMotion.matches) frame = requestAnimationFrame(animate);
    }

    updateMotion();
    list.addEventListener("pointerdown", pauseForInteraction);
    reducedMotion.addEventListener("change", updateMotion);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      list.removeEventListener("pointerdown", pauseForInteraction);
      reducedMotion.removeEventListener("change", updateMotion);
    };
  }, []);

  return (
    <nav className="home-flavour-carousel" aria-label="Shop signature flavours">
      <div className="home-flavour-ribbon">
        <div className="home-flavour-icing" aria-hidden="true" />
        <ul ref={track}>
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
      </div>
    </nav>
  );
}
