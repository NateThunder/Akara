"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { flavourMenus } from "../custom-cakes/cake-options";

import { signatureCatalogue } from "./catalogue";

function FlavourPreview({ index }: { index: number }) {
  const { name, description } = flavourMenus.standard[index];
  const [slug, dietary, catalogueDescription] = signatureCatalogue[index];

  return (
    <>
      <img key={slug} src={`/signature-flavours/${slug}.webp`} alt={`${name} cake`} width={720} height={540} loading="lazy" />
      <div key={name} className="signature-copy">
        <p>{catalogueDescription ?? description}</p>
        {dietary && <p className="signature-flavour-dietary">{dietary}</p>}
      </div>
    </>
  );
}

export default function SignatureFlavours() {
  const [current, setCurrent] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const selected = focus ?? hover ?? current;
  const list = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const element = list.current;
    if (!element) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const automatic = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const rows = Array.from(element.children);
    function selectNearest() {
      let distance = Infinity;
      let nearest = 0;
      rows.forEach((row, index) => {
        const { top, height } = row.getBoundingClientRect();
        const delta = Math.abs(top + height / 2 - window.innerHeight / 2);
        if (delta < distance) {
          distance = delta;
          nearest = index;
        }
      });
      setCurrent(nearest);
    }
    function sync() {
      window.removeEventListener("scroll", selectNearest);
      window.removeEventListener("resize", selectNearest);
      if (!desktop.matches) setHover(null);
      if (automatic.matches) {
        selectNearest();
        window.addEventListener("scroll", selectNearest, { passive: true });
        window.addEventListener("resize", selectNearest);
      }
    }
    sync();
    desktop.addEventListener("change", sync);
    automatic.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      automatic.removeEventListener("change", sync);
      window.removeEventListener("scroll", selectNearest);
      window.removeEventListener("resize", selectNearest);
    };
  }, []);

  return (
    <div className="signature-flavour-catalogue">
      <ul className="signature-flavour-list" ref={list}>
        {flavourMenus.standard.map(({ name }, index) => {
          const [slug] = signatureCatalogue[index];
          const isActive = index === selected;
          return (
            <li key={slug} className="signature-flavour" data-active={isActive}>
              <button
                type="button"
                aria-label={name}
                aria-expanded={isActive}
                aria-controls={`signature-${slug} signature-desktop-preview`}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse" && window.matchMedia("(min-width: 1024px)").matches) {
                    setHover(index);
                  }
                }}
                onPointerLeave={() => setHover(null)}
                onBlur={() => setFocus(null)}
                onFocus={(event) => {
                  if (!event.currentTarget.matches(":focus-visible")) return;
                  if (window.matchMedia("(min-width: 1024px)").matches) setFocus(index);
                }}
                onClick={(event) => {
                  const button = event.currentTarget;
                  const mobile = window.matchMedia("(max-width: 1023px)").matches;
                  if (mobile || event.currentTarget.matches(":focus-visible") || !window.matchMedia("(hover: hover)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                    setCurrent(mobile && isActive ? -1 : index);
                  }
                  if (mobile) {
                    requestAnimationFrame(() => button.scrollIntoView({ block: "nearest" }));
                  }
                }}
              >
                <span aria-hidden="true">{name}</span>
                <span aria-hidden="true" className="signature-flavour-italic">{name}</span>
              </button>
              <div className="signature-flavour-preview" id={`signature-${slug}`} hidden={!isActive}>
                {isActive && <FlavourPreview index={index} />}
              </div>
            </li>
          );
        })}
      </ul>
      <div className="signature-flavour-sticky">
        <div
          id="signature-desktop-preview"
          className="signature-flavour-preview"
          data-side={selected % 2 === 0 ? "left" : "right"}
        >
          {selected >= 0 && <FlavourPreview index={selected} />}
        </div>
      </div>
    </div>
  );
}
