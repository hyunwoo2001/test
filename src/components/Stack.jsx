export default function Stack() {
  return <svg className="art" aria-hidden="true" viewBox="0 0 360 210" fill="none">
    <defs>
      <linearGradient id="top" x2=".8" y2="1">
        <stop stopColor="white"/><stop offset="1" stopColor="#97caff"/>
      </linearGradient>
      <linearGradient id="side">
        <stop stopColor="#73bcff"/><stop offset=".49" stopColor="#bccfff"/>
        <stop offset=".52" stopColor="#518eff"/><stop offset="1" stopColor="#164dce"/>
      </linearGradient>
    </defs>
    <g stroke="#a4ddff" strokeOpacity=".6">
      <path d="M0 120h52l42-25h78M65 28l66 40M210 97l88-52h62M212 140l62 36h86M240 123h64l55-32M16 196l105-61"/>
      {[ [52,120],[65,28],[298,45],[274,176],[304,123],[62,169] ].map(([x,y]) =>
        <circle key={x} cx={x} cy={y} r="4" fill="#ccfaff" strokeWidth="5" strokeOpacity=".3"/>)}
    </g>
    {[0,1,2].map(i => <g key={i} transform={'translate(0 '+(108-i*35)+')'} stroke="#d5eeff">
      <path d="M98 36v13q0 5 7 9l66 34q9 5 18 0l66-34q7-4 7-9V36Z" fill="url(#side)"/>
      <path d="M105 30l65-33q10-5 20 0l65 33q14 7 0 14l-65 33q-10 5-20 0l-65-33q-14-7 0-14Z" fill={i===2?'url(#top)':'#589cff'}/>
      <path d="M211 75l29-15" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="118" cy="57" r="2" fill="white"/>
    </g>)}
    <g transform="translate(180 75) scale(1 .55)" stroke="#2461eb" strokeWidth="5">
      <ellipse cy="-14" rx="23" ry="9"/>
      <path d="M-23-14V14a23 9 0 0 0 46 0v-28M-23 0a23 9 0 0 0 46 0"/>
    </g>
  </svg>
}
