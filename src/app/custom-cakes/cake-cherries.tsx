export default function CakeCherries({ sheet = false }: { sheet?: boolean }) {
  return <g>
    <defs>
      <radialGradient id="maraschino-skin" cx=".64" cy=".26" r=".77">
        <stop stopColor="#ff635e" />
        <stop offset=".38" stopColor="#f50921" />
        <stop offset=".78" stopColor="#d30014" />
        <stop offset="1" stopColor="#a50520" />
      </radialGradient>
      <linearGradient id="cream-fold">
        <stop stopColor="#c6a276" /><stop offset=".52" stopColor="#fff6db" /><stop offset="1" stopColor="#fffdf4" />
      </linearGradient>
      <g id="cream-star">
        <circle r="15" fill="#d4b58c" />
        {Array.from({ length: 11 }, (_, i) =>
          <path key={i} transform={`rotate(${i * 360 / 11})`} fill="url(#cream-fold)"
            d="M0 0Q-11 -16 -3 -16Q1 -17 3 -13Q-3 -8 0 0" />)}
        <circle r="3" fill="#fff9e8" />
      </g>
      <g id="maraschino">
        <ellipse cy="3" rx="19" ry="18" fill="#712519" opacity=".18" />
        <path d="M0 -18C24 -23 27 17 3 19C-22 23 -26 -19 0 -18" fill="url(#maraschino-skin)" />
        <ellipse cy="-6" rx="5" ry="4" fill="#97001a" />
        <path d="M-5 -5Q-2 2 5 -3M9 -12Q13 -10 13 -6" fill="none" stroke="#ffb9ae" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="7" cy="-14" rx="2.6" ry="1.4" fill="#fff4e8" />
      </g>
    </defs>
    {sheet ? <>
      {[-95, 95].map(y => <g key={y} transform={`translate(0 ${y})`}>
        {[-222, -111, 0, 111, 222].map((x, index) =>
          <g key={x} transform={`translate(${x} 10) scale(1.25)`}>
            <use href="#cream-star" transform="scale(1.75)" />
            <use href="#maraschino" />
            <path d={index % 2 ? "M0 -6Q-3 -29 -24 -39" : "M0 -6Q4 -30 22 -40"} fill="none" stroke="#501321" strokeWidth="2.5" strokeLinecap="round" />
          </g>)}
      </g>)}
    </> : <g transform="translate(-86 81)">
    <use href="#cream-star" x="-36" y="10" />
    <use href="#cream-star" x="35" y="-9" />
    <use href="#maraschino" x="-26" y="-14" />
    <use href="#maraschino" x="9" y="-8" />
    <use href="#cream-star" x="-9" y="17" />
    <use href="#maraschino" x="25" y="21" />
    <g fill="none" stroke="#501321" strokeWidth="2.1" strokeLinecap="round">
      <path d="M-26 -20Q-15 -50 -22 -69" />
      <path d="M9 -14Q23 -46 53 -58" />
      <path d="M25 15C24 -8 11 -51 34 -66" />
    </g>
    <path fill="#501321" d="M31 -63Q36 -74 40 -69Q41 -66 31 -63M49 -56Q57 -66 59 -60Q59 -57 49 -56" />
    </g>}
  </g>;
}
