const petals = {
  gerbera: ["#500026", "#a10051", "#d52b80"],
  dahlia: ["#230414", "#570523", "#901341"],
  ivory: ["#ac946e", "#eee3c8", "#fffef2"],
  rose: ["#400017", "#960024", "#db1744"],
};

function Bloom({ tone, layers, count, width }: {
  tone: keyof typeof petals; layers: number; count: number; width: number;
}) {
  return <g>
    {Array.from({ length: layers }, (_, row) => {
      const scale = (.76 ** row).toFixed(5);
      const n = count - row * 2;
      return <g key={row} transform={`rotate(${row * 13}) scale(${scale})`}>
        {Array.from({ length: n }, (_, i) =>
          <use key={i} href="#flower-petal" fill={`url(#petal-${tone})`}
            transform={`rotate(${360 * i / n}) scale(${width} ${1 - (i * 7 % 5) * .018})`} />)}
      </g>;
    })}
    <circle r={tone === "gerbera" ? 10 : 4} fill={tone === "ivory" ? "#ccaa65" : "#210810"} />
  </g>;
}

export default function CakeFlowers({ sheet = false }: { sheet?: boolean }) {
  return <g>
    <defs>
      {Object.entries(petals).map(([tone, [base, mid, edge]]) =>
        <linearGradient key={tone} id={`petal-${tone}`} x1="0" y1="1" x2=".25" y2="0">
          <stop stopColor={base} /><stop offset=".72" stopColor={mid} />
          <stop offset=".95" stopColor={edge} /><stop offset="1" stopColor={mid} />
        </linearGradient>)}
      <path id="flower-petal" d="M0 0C-3 -13 -12 -42 -3 -48C9 -56 10 -30 0 0Z" stroke="#260617" strokeOpacity=".14" />
      <g id="flower-leaf">
        <path d="M0 0Q-17 -24 2 -51Q16 -33 0 0" fill="#26391c" />
        <path d="M0 0Q-4 -27 2 -51" fill="none" stroke="#657044" />
      </g>
      <g id="button-bloom"><Bloom tone="dahlia" layers={6} count={22} width={.72} /></g>
      <g id="white-bloom"><Bloom tone="ivory" layers={3} count={16} width={.85} /></g>
    </defs>
    {sheet ? <>
      {[0, 180].map(angle => <g key={angle} transform={`rotate(${angle}) translate(-204 -77)`}>
        <use href="#flower-leaf" transform="translate(-19 36) rotate(202)" />
        <use href="#flower-leaf" transform="translate(88 -33) rotate(90)" />
        <use href="#flower-leaf" transform="translate(54 -17) rotate(125)" />
        <use href="#flower-leaf" transform="translate(-22 -21) rotate(-43)" />
        <use href="#white-bloom" transform="translate(-27 72) scale(.65)" />
        <use href="#white-bloom" transform="translate(102 -21) scale(.51)" />
        <use href="#button-bloom" transform="translate(59 -22) scale(.79)" />
        <Bloom tone="gerbera" layers={3} count={24} width={1.04} />
        <use href="#button-bloom" transform="scale(.45)" />
        <circle r="10" fill="#1d0810" />
      </g>)}
    </> : <>
    {[
      [-38,-124,8],[-28,-127,49],[-29,-124,110],[-81,-102,-15],
      [-123,-45,-15],[-115,-36,-57],[-112,38,-34],[-78,95,193],
      [-57,111,158],[-54,113,105],[-94,71,55],
    ].map(([x,y,angle]) => <use key={x} href="#flower-leaf" transform={`translate(${x} ${y}) rotate(${angle})`} />)}
    <use href="#button-bloom" transform="translate(-22 -129) scale(.58)" />
    <use href="#white-bloom" transform="translate(-137 35) scale(.82)" />
    <use href="#white-bloom" transform="translate(-95 20) scale(.65)" />
    <use href="#button-bloom" transform="translate(-38 86) scale(.53)" />
    <g transform="translate(-86 86) rotate(14) scale(1.08)">
      <Bloom tone="dahlia" layers={6} count={14} width={1.38} />
    </g>
    <g transform="translate(-78 -99) rotate(-10) scale(1.06 .98)">
      <Bloom tone="gerbera" layers={3} count={24} width={1.04} />
      <use href="#button-bloom" transform="scale(.49)" />
      <circle r="10" fill="#1d0810" />
    </g>
    <g transform="translate(-124 -31) rotate(-32) scale(1 .89)">
      <circle r="38" fill="#620021" />
      {Array.from({ length: 13 }, (_, i) =>
        <path key={i} transform={`rotate(${i * 137}) scale(${(.86 ** i).toFixed(5)})`} fill="url(#petal-rose)"
          d="M-38 6Q-48 -25 -21 -34Q6 -52 33 -24Q42 -12 34 7C16 -29 -25 -25 -38 6" />)}
    </g>
    </>}
  </g>;
}
