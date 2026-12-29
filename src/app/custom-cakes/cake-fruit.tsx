export default function CakeFruit({ sheet = false }: { sheet?: boolean }) {
  return <g>
    <defs>
      <radialGradient id="blueberry-skin" cx=".34" cy=".26" r=".73">
        <stop stopColor="#8391ab" /><stop offset=".46" stopColor="#394562" /><stop offset="1" stopColor="#101121" />
      </radialGradient>
      <radialGradient id="strawberry-flesh" cx=".5" cy=".38" r=".61">
        <stop stopColor="#ffefd2" /><stop offset=".54" stopColor="#ffa580" />
        <stop offset=".86" stopColor="#f45940" /><stop offset="1" stopColor="#ce2729" />
      </radialGradient>
      <radialGradient id="raspberry-bead" cx=".32" cy=".25" r=".76">
        <stop stopColor="#ff7777" /><stop offset=".45" stopColor="#ce163c" /><stop offset="1" stopColor="#83082b" />
      </radialGradient>
      <g id="blueberry">
        <circle r="14" fill="url(#blueberry-skin)" />
        <path d="M0 -9L2 -5L6 -6L4 -2L7 1L2 1L0 5L-2 1L-6 2L-4 -2L-6 -6L-2 -5Z" fill="#16182a" stroke="#69718a" />
      </g>
      <g id="strawberry">
        <path d="M0 -16Q-17 -18 -20 -30L-6 -25L-3 -37L3 -26L17 -32Q14 -22 0 -16" fill="#537338" />
        <path d="M0 -22C-17 -32 -29 -15 -21 4Q-13 25 0 31Q13 26 22 3C29 -16 15 -31 0 -22Z" fill="url(#strawberry-flesh)" stroke="#d12e2c" strokeWidth="2" />
        <path d="M-9 -19Q0 -14 9 -19Q4 3 0 21Q-6 0 -9 -19" fill="#fff2d3" opacity=".76" />
        <path d="M-2 -10Q-3 1 0 10Q4 -1 1 -10Z" fill="#edac81" />
        {[-1, 1].map(side => <path key={side} transform={`scale(${side} 1)`} d="M13 -19l1 2M19 -10v2M18 0l-1 2M14 9l-1 2M8 18l-1 2" stroke="#ffe6a3" strokeWidth="1.8" strokeLinecap="round" />)}
      </g>
      <g id="raspberry">
        <ellipse rx="16" ry="18" fill="#800825" />
        {[13, 8, 3].map((radius, row) =>
          <g key={radius} transform={`translate(0 ${row * 2 - 1}) scale(1 1.12)`}>
            {Array.from({ length: 13 - row * 5 }, (_, i) =>
              <circle key={i} transform={`rotate(${360 * i / (13 - row * 5) + row * 17})`}
                cy={radius} r="4.4" fill="url(#raspberry-bead)" />)}
          </g>)}
      </g>
    </defs>
    {sheet ? <>
      {[0, 180].map(angle =>
        <g key={angle} transform={`rotate(${angle}) translate(-212 -83)`}>
          <use href="#blueberry" x="-24" y="-25" />
          <use href="#blueberry" x="99" y="-33" />
          <use href="#blueberry" x="-24" y="56" />
          <use href="#raspberry" transform="translate(-23 83) rotate(16)" />
          <use href="#blueberry" x="54" y="1" />
          <use href="#strawberry" transform="translate(71 -24) rotate(28) scale(.92)" />
          <use href="#raspberry" transform="translate(36 -18) rotate(25)" />
          <use href="#raspberry" transform="translate(-18 26) rotate(-18)" />
          <use href="#blueberry" x="23" y="15" />
          <use href="#strawberry" transform="rotate(-35) scale(1.16)" />
        </g>)}
    </> : <>
    <use href="#blueberry" transform="translate(-22 -121) scale(.86)" />
    <use href="#blueberry" transform="translate(-70 -105)" />
    <use href="#raspberry" transform="translate(-81 -79) rotate(24)" />
    <use href="#blueberry" transform="translate(-102 -71) scale(.94)" />
    <use href="#blueberry" transform="translate(-55 -65) scale(.88)" />
    <use href="#blueberry" transform="translate(-96 -42)" />
    <use href="#raspberry" transform="translate(-116 -22) rotate(-25)" />
    <use href="#blueberry" transform="translate(-85 -15) scale(.9)" />
    <use href="#blueberry" transform="translate(-119 8)" />
    <use href="#raspberry" transform="translate(-89 10) rotate(20)" />
    <use href="#blueberry" transform="translate(-111 38) scale(.9)" />
    <use href="#blueberry" transform="translate(-57 21) scale(.82)" />
    <use href="#raspberry" transform="translate(-81 39) rotate(-12) scale(.85)" />
    <use href="#raspberry" transform="translate(-95 62) rotate(-36)" />
    <use href="#blueberry" transform="translate(-79 87)" />
    <use href="#raspberry" transform="translate(-53 103) rotate(24)" />
    <use href="#blueberry" transform="translate(-27 121) scale(.85)" />
    <use href="#strawberry" transform="translate(-45 -98) rotate(-27) scale(.9)" />
    <use href="#strawberry" transform="translate(-111 -53) rotate(-12) scale(.83)" />
    <use href="#strawberry" transform="translate(-63 -30) rotate(16)" />
    <use href="#strawberry" transform="translate(-55 69) rotate(-42) scale(.98)" />
    </>}
  </g>;
}
