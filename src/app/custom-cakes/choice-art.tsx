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

function Blossom({ x, y, colour }: { x: number; y: number; colour: string }) {
  return <g transform={`translate(${x} ${y})`}>
    {[0, 72, 144, 216, 288].map(angle =>
      <circle key={angle} transform={`rotate(${angle})`} cy="-6" r="5" fill={colour} />
    )}
    <circle r="4" fill="#c18236" />
    <circle cx="-1" cy="-1" r="2.5" fill="#ffda77" />
  </g>;
}

const artwork = {
  piping: <>
    <path fill="#deb88b" d="M34 12 33 4l12 8-8 5C41 26 28 31 17 35l-6-6c2-13 6-24 20-17Z" />
    <path fill="#ffebc8" d="m33 12 1-8 6 5-5 5ZM11 29Q15 4 32 13q2 8-17 19Z" />
    <path fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" d="M18 23q2-7 7-7" />
    <path fill="#c96678" d="m30 13 4-4 5 5-4 4Z" />
    <path fill="#82766a" d="m11 28 7 7-10 4-2-2Z" />
    <path d="M8 38Q4 43 15 41l19-1q8-3-1-4l-9 1q-4-2 5-4" fill="none" stroke="#eb879c" strokeWidth="4" strokeLinecap="round" />
  </>,
  candle: <>
    {["#e88191", "#91a66a", "#b396ce"].map((colour, i) =>
      <g key={colour} transform={`translate(${11 + i * 13} ${i === 1 ? 0 : 5})`}>
        <path fill="#ed9337" d="M0 4C-2 8-8 14 0 15 8 14 2 7 0 4" />
        <path fill="#ffe289" d="M0 9q-5 6 0 6t0-6" />
        <path fill={colour} d="M-4 16h8v22h-8z" />
        <path fill="#fff1d5" d="m-4 22 8-5v4l-8 5Zm0 9 8-5v4l-8 5Z" />
        <path fill="#422a16" opacity=".16" d="M1 16h3v22H1z" />
      </g>)}
  </>,
  flower: <>
    <path fill="#73864a" d="M22 43 9 20l15 15L35 9l-9 34ZM21 35Q5 37 3 23q12 0 18 12M26 37q3-14 19-13-2 12-19 13" />
    <Blossom x={27} y={15} colour="#ea8ca1" />
    <Blossom x={14} y={21} colour="#ffe0ad" />
    <Blossom x={33} y={25} colour="#cc617b" />
    <path fill="#ecb579" d="m18 35 12-2-1 5-9 1Z" />
  </>,
  fruit: <>
    <path fill="#c94242" d="M5 17q3-9 16-7 12 4 7 15L16 40Q6 40 5 17" />
    <path fill="#ef6754" d="M5 17q2-7 12-6 10 6-4 26Q6 34 5 17" />
    <path fill="#6c8742" d="m13 12-6-6 9 3 5-5 1 6 9 1-9 4 1 5-7-5-6 3Z" />
    <path stroke="#ffe3a0" strokeWidth="2.5" strokeLinecap="round" d="m10 22 0 1m7-3v1m-3 7v1m8-5v1" />
    {[32, 21].map((x,i) => <g key={x} transform={`translate(${x} ${19+i*17})`}>
      <circle r="8" fill="#434274" /><circle cx="-2" cy="-2" r="5.5" fill="#777bab" />
      <path fill="#393864" d="m-3-5 3 1 2-1-1 3-3 1Z" />
    </g>)}
    {[[32,29],[38,29],[29,34],[36,35],[41,35],[33,40],[39,40]].map(([x,y]) =>
      <circle key={x} cx={x} cy={y} r="4" fill={x%2 ? "#b32952" : "#e04768"} />)}
  </>,
  cherries: <>
    <path d="M13 31Q14 14 30 6q-2 14 5 23" fill="none" stroke="#795333" strokeWidth="3" />
    <path fill="#82974b" d="M29 8Q12 2 7 14q13 2 22-6" />
    {[14,34].map((x,i) => <g key={x} transform={`translate(${x} ${33-i*4})`}>
      <circle r="11" fill="#9f1c36" /><circle cx="-2" cy="-2" r="9" fill="#dc3342" />
      <path d="M-7-2q1-4 4-4" stroke="#ffdbcb" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>)}
  </>,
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
