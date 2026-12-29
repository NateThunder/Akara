import type { CSSProperties } from "react";
﻿import CandlePack from "./cake-candles";
import CakeCherries from "./cake-cherries";
import CakeFruit from "./cake-fruit";
import CakeFlowers from "./cake-flowers";

type PreviewKind = "candle" | "flower" | "fruit" | "cherries" | "inscription";

export default function CakePreview({ icing, kind, message, sheet }: {
  sheet: boolean;
  icing: string;
  kind: PreviewKind;
  message?: string;
}) {
  if (kind === "candle") return <CandlePack />;

  const inscription = message?.trim() || "Happy Birthday!";
  if (sheet) return (
    <span className="cake-preview sheet-preview" style={{ "--cake-swatch": icing } as CSSProperties} aria-hidden="true">
      <svg viewBox="-285 -154 570 308">
        {kind === "flower" && <CakeFlowers sheet />}
        {kind === "fruit" && <CakeFruit sheet />}
        {kind === "cherries" && <CakeCherries sheet />}
        {kind === "inscription" && <foreignObject x="-230" y="-96" width="460" height="192">
          <span className="cake-inscription" style={{ fontSize: inscription.length > 24 ? 38 : 52 }}>{inscription}</span>
        </foreignObject>}
      </svg>
    </span>
  );

  return (
    <svg className="cake-preview" viewBox="-180 -180 360 360" aria-hidden="true">
      <defs>
        <radialGradient id={kind + "-light"} cx=".42" cy=".38" r=".65">
          <stop stopColor="white" stopOpacity=".32" />
          <stop offset=".78" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="#7c492c" stopOpacity=".24" />
        </radialGradient>
      </defs>
      <circle cy="4" r="169" fill="#673921" opacity=".09" />
      <circle r="168" fill="#fffdf7" stroke="#e1cfb3" />
      <circle cy="3" r="154" fill="#c99e78" />
      <circle r="154" fill={icing} />
      <circle r="154" fill={`url(#${kind}-light)`} />
      {kind === "flower" && <CakeFlowers />}
      {kind === "fruit" && <CakeFruit />}
      {kind === "cherries" && <CakeCherries />}
      {kind === "inscription" && <foreignObject x="-106" y="-76" width="212" height="152">
        <span className="cake-inscription" style={{ fontSize: inscription.length > 24 ? 24 : inscription.length > 16 ? 32 : 40 }}>{inscription}</span>
      </foreignObject>}
    </svg>
  );
}
