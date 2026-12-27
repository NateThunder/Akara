export default function CakeFruit() {
  return <g>
    <defs>
      <radialGradient id="blueberry-skin" cx=".34" cy=".26" r=".73">
        <stop stopColor="#8391ab" /><stop offset=".46" stopColor="#394562" /><stop offset="1" stopColor="#101121" />
      </radialGradient>
      <radialGradient id="cherry-skin" cx=".35" cy=".28" r=".72">
        <stop stopColor="#a32f45" /><stop offset=".48" stopColor="#5e0c28" /><stop offset="1" stopColor="#22091a" />
      </radialGradient>
      <radialGradient id="raspberry-bead" cx=".32" cy=".25" r=".76">
        <stop stopColor="#ff7777" /><stop offset=".45" stopColor="#ce163c" /><stop offset="1" stopColor="#83082b" />
      </radialGradient>
      <g id="blueberry">
        <circle r="14" fill="url(#blueberry-skin)" />
        <path d="M0 -9L2 -5L6 -6L4 -2L7 1L2 1L0 5L-2 1L-6 2L-4 -2L-6 -6L-2 -5Z" fill="#16182a" stroke="#69718a" />
      </g>
      <g id="dark-cherry">
        <path d="M0 -17C-30 -28 -27 19 -3 22C24 26 32 -26 0 -17" fill="url(#cherry-skin)" />
        <path d="M-16 -5Q-15 -12 -10 -12" fill="none" stroke="#ffd9db" strokeWidth="3" opacity=".62" strokeLinecap="round" />
        <ellipse cy="-10" rx="6" ry="3" fill="#360a17" />
        <path d="M0 -10Q-6 -33 8 -55" fill="none" stroke="#483d1e" strokeWidth="2.5" strokeLinecap="round" />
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
    <use href="#blueberry" transform="translate(-13 -133)" />
    <use href="#raspberry" transform="translate(-41 -124) rotate(30)" />
    <use href="#blueberry" transform="translate(-72 -118) scale(1.1)" />
    <use href="#blueberry" transform="translate(-92 -97)" />
    <use href="#raspberry" transform="translate(-111 -80) rotate(-36)" />
    <use href="#blueberry" transform="translate(-86 -69) scale(.94)" />
    <use href="#blueberry" transform="translate(-116 -54) scale(.84)" />
    <use href="#blueberry" transform="translate(-132 -42)" />
    <use href="#raspberry" transform="translate(-100 -31) rotate(16)" />
    <use href="#blueberry" transform="translate(-136 8) scale(1.12)" />
    <use href="#blueberry" transform="translate(-104 16) rotate(80)" />
    <use href="#raspberry" transform="translate(-129 40) rotate(-25)" />
    <use href="#blueberry" transform="translate(-88 58)" />
    <use href="#blueberry" transform="translate(-93 96) scale(.92)" />
    <use href="#raspberry" transform="translate(-66 111) rotate(30)" />
    <use href="#blueberry" transform="translate(-39 125)" />
    <use href="#blueberry" transform="translate(-104 38) scale(.92)" />
    <use href="#dark-cherry" transform="translate(-62 -96) rotate(20)" />
    <use href="#dark-cherry" transform="translate(-125 -17) rotate(-32) scale(.9)" />
    <use href="#dark-cherry" transform="translate(-108 69) rotate(-46)" />
    <use href="#raspberry" transform="translate(-72 85) scale(.8)" />
    <use href="#blueberry" transform="translate(-97 -4) scale(.82)" />
  </g>;
}
