import { useEffect, useRef, type ReactNode } from "react";

export function ChoiceArt({ children, slice = false }: { children: ReactNode; slice?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    const choice = svg?.closest(".custom-choice");
    if (!svg || !choice) return;
    const motion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let hovered = false;
    const enter = () => {
      hovered = true;
      if (motion.matches) svg.dataset.bobbing = "true";
    };
    const leave = () => { hovered = false; };
    const settle = (event: AnimationEvent) => {
      if (event.animationName === "custom-slice-bob" && !hovered) delete svg.dataset.bobbing;
    };
    const preferenceChanged = () => {
      if (!motion.matches) delete svg.dataset.bobbing;
    };
    choice.addEventListener("pointerenter", enter);
    choice.addEventListener("pointerleave", leave);
    svg.addEventListener("animationiteration", settle);
    motion.addEventListener("change", preferenceChanged);
    return () => {
      choice.removeEventListener("pointerenter", enter);
      choice.removeEventListener("pointerleave", leave);
      svg.removeEventListener("animationiteration", settle);
      motion.removeEventListener("change", preferenceChanged);
    };
  }, []);
  return (
    <svg ref={ref} className={slice ? "custom-cake-slice" : "custom-option-icon"}
      viewBox={slice ? "0 0 120 96" : "0 0 48 48"} aria-hidden="true">
      <ellipse cx={slice ? 61 : 24} cy={slice ? 85 : 44} rx={slice ? 44 : 18} ry={slice ? 5 : 2.5} fill="#e8dfd0" />
      <g className="custom-art-body">{children}</g>
    </svg>
  );
}

const artwork = {
  collection: <>
    <path fill="#edd1a4" d="m5 17 22-5 16 6v20l-22 6-16-7Z" />
    <path fill="#c8a47e" d="m21 23 22-6v21l-22 6Z" />
    <path fill="#fff0cc" d="m3 15 24-6 18 7-24 7Z" />
    <path fill="#dcb886" d="m3 15 18 8 24-7v6l-24 6-18-7Z" />
    <path fill="var(--brand-teal)" d="m10 18 23-7 5 2-23 7v21l-5-2Zm19 2L11 13l6-2 18 7v22l-6 2Z" />
    <path d="M24 15C3 14 13-4 24 15 39-4 43 15 24 15Z" fill="none" stroke="var(--brand-teal)" strokeWidth="3.5" />
  </>,
  delivery: <>
    <path fill="var(--brand-teal)" d="M3 38V16q0-5 5-5h19q4 0 5 5h5q3 0 8 12v10Z" />
    <path fill="#ffe5b4" d="M3 17q0-6 5-6h19q4 0 5 6Zm29 2h5l5 9H32ZM2 34h44v4H2Z" />
    <path fill="#422a16" opacity=".16" d="M28 17h3v17h-3z" />
    <path fill="#fff1d4" d="M16 31Q4 23 12 21q2 0 4 2 5-5 7 1 0 3-7 7" />
    {[12,36].map(x => <g key={x}><circle cx={x} cy="38" r="6" fill="#493d38" /><circle cx={x} cy="38" r="2.8" fill="#ebd9bd" /></g>)}
  </>,
};

export function OptionIcon({ name }: { name: keyof typeof artwork }) {
  return <ChoiceArt>{artwork[name]}</ChoiceArt>;
}
