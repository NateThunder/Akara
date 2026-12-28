const packs = [
  { angle: 17, x: 71, y: -5, foil: "#ab8442", wax: ["#a67432", "#d3ae61", "#e4bf70", "#bd903a", "#dfb55e"] },
  { angle: -22, x: -65, y: -10, foil: "#88898a", wax: ["#a0a1a5", "#c2c4cb", "#d5d4da", "#b1b0ba", "#93979c"] },
  { angle: 9, x: 5, y: 15, foil: "#d6897d", wax: ["#dd8798", "#f4b986", "#efd884", "#a9bfac", "#bbb1d2"] },
];

export default function CandlePack() {
  return <svg className="cake-preview" viewBox="-180 -180 360 360" aria-hidden="true">
    <defs>
      <linearGradient id="pack-paper" x2=".85" y2="1">
        <stop stopColor="#fff" /><stop offset=".6" stopColor="#faf8f3" /><stop offset="1" stopColor="#e8e3dc" />
      </linearGradient>
      <linearGradient id="wax-sheen">
        <stop stopColor="#241704" stopOpacity=".28" />
        <stop offset=".32" stopColor="white" stopOpacity=".65" />
        <stop offset=".72" stopColor="white" stopOpacity="0" />
        <stop offset="1" stopColor="#492d16" stopOpacity=".32" />
      </linearGradient>
    </defs>
    {packs.map(({ angle, x, y, foil, wax }) =>
      <g key={foil} transform={`translate(${x} ${y}) rotate(${angle})`}>
        <rect x="-42" y="-105" width="98" height="254" fill="#442515" opacity=".13" />
        <path d="M-45 -105V-134Q-45 -141 -38 -141H38Q45 -141 45 -134V-105Z M-22 -126H-8Q0 -137 8 -126H22V-118H-22Z" fill={foil} fillRule="evenodd" />
        <path d="M45 -107L52 -101V143L45 138Z" fill="#afa597" />
        <path d="M-45 138H45L52 143H-39Z" fill="#c7bfb0" />
        <rect x="-45" y="-107" width="90" height="245" fill="url(#pack-paper)" stroke="#c5bcad" strokeWidth="1.4" />
        <rect x="-28" y="-79" width="56" height="178" fill="#59463d" />
        {wax.map((colour, i) => <g key={colour} transform={`translate(${i*11-27.5} 0)`}>
          <path d="M5 -73V-62" stroke="#fff4e2" strokeWidth="2" />
          <rect y="-63" width="11" height="162" rx="2" fill={colour} />
          <rect y="-63" width="11" height="162" rx="2" fill="url(#wax-sheen)" />
        </g>)}
        <path d="M-28 -79H28V-61L-28 21Z" fill="white" opacity=".13" />
        <path d="M-28 99V-79H28" fill="none" stroke="#897b6c" strokeWidth="2" />
      </g>)}
  </svg>;
}
