import { memo, useId } from 'react';

// Skies, horizon light, distant hills, near hills and foreground silhouettes.
const colours: Record<string, [string, string, string, string, string, string]> = {
  forge: ['#302036', '#fb7544', '#ffe19c', '#b74439', '#682b36', '#231927'],
  cherry: ['#904576', '#fec4c2', '#fff3de', '#c77994', '#984e7a', '#482840'],
  ocean: ['#087b9e', '#8de7dc', '#fff6cc', '#3aabba', '#137995', '#0d435d'],
  royal: ['#241447', '#b387f6', '#ffe3ff', '#8254bc', '#503583', '#271944'],
  gold: ['#a45429', '#ffe085', '#fff8c5', '#eea544', '#b96927', '#6a372c'],
  valentine: ['#7e2351', '#ff9c93', '#ffdfbf', '#d04e69', '#962b54', '#4b1c3d'],
  japan: ['#20365a', '#ffac81', '#ff624d', '#827080', '#414159', '#191c33'],
  cyber: ['#061c30', '#12c9b3', '#abffe2', '#097276', '#123452', '#071b2c'],
  arctic: ['#172652', '#76cfe2', '#e2fffe', '#6e9bc6', '#365a90', '#1d305c'],
  volcano: ['#291535', '#f44424', '#ffc565', '#ac2634', '#532441', '#21182d'],
  god: ['#4d8ec0', '#fce3b2', '#fff8dc', '#dfb990', '#9e7f69', '#674751'],
};

function PineLine({ colour }: { colour: string }) {
  return <g fill={colour}>
    {Array.from({ length: 45 }, (_, i) => {
      const height = 6 + (i * 19) % 31 + Math.pow(Math.abs(i - 22) / 22, 4) * 68;
      return <path key={i} transform={`translate(${i * 14} 241) scale(${height / 56})`} d="M0-56 9-33 5-34 13-19 7-20 17-2 2-6 2 1H-2V-6L-17-2-7-20-13-19-5-34-9-33Z" />;
    })}
  </g>;
}

function Silhouette({ id, light, dark, middle }: { id: string; light: string; dark: string; middle: string }) {
  switch (id) {
    case 'forge':
      return <>
        <path fill={dark} d="M228 214l38-49 67-10 21-20 40-6 48 12 85 58 73-7v48H0v-18z" />
        <path fill={dark} d="M333 156v-36h-9l33-24v-8h9v9l29 20h-6v39h-19v-32h-20v32zm68 1v-51h-6l13-7V61h-2v-5h18v5h-2v38l11 6h-5v48z" />
        <path fill={light} d="M343 112h6v7h-6zm10 0h6v7h-6zm15 0h6v7h-6zm11 0h6v7h-6zm28-1h3v16h-3zm8 0h3v16h-3z" />
        <path fill={light} opacity=".56" d="M411 49c-20-4-20-19-35-20-19 2-25-4-35-19 34 18 64-4 70 39Z" />
        <path fill="#ffc26a" d="M366 155l-15 8 31 10-53 16 21 11-63 40h116l-26-32-25-17 42-19-34-10 8-7Z" />
        <PineLine colour={dark} />
      </>;
    case 'arctic':
      return <>
        <path fill={middle} d="M107 194 280 39 320 90 343 77 473 191Z" />
        <path fill={light} d="M177 132 280 39 320 90 343 77 395 123 342 105 332 120 307 96 303 111 281 69 256 111 254 96 202 132 207 117Z" />
        <path fill="#3d669b" d="M280 39 290 127 312 114 334 154 387 177 343 100 316 93Z" opacity=".65" />
        <PineLine colour={dark} />
      </>;
    case 'japan':
      return <>
        <path fill={middle} d="M93 184 245 68 259 68 279 84 398 184Z" />
        <path fill="#fff0dc" d="M186 113 245 68H259L315 113 283 99 284 110 265 94 259 104 246 91 227 109 228 98Z" />
        <path fill={dark} d="M354 69q70 18 140 0l-6 11q-61 14-128 0Zm15 19h110v6H369Zm10 2h10l-6 112h-12zm82 0h10l8 112h-12zm-99 15h126v7H362zm58-12h8v13h-8Z" />
        <PineLine colour={dark} />
      </>;
    case 'cyber':
      return <>
        {Array.from({ length: 22 }, (_, i) => {
          const x = i * 29;
          const y = 48 + (i * 43) % 86;
          return <g key={i}>
            <path fill={i % 3 ? dark : middle} d={`M${x} 170V${y}h9v-8h2v8h13v${170-y}Z`} />
            <path stroke={i % 3 ? '#8bffe6' : '#ff74ce'} strokeWidth="3" strokeDasharray="3 6" opacity=".8" d={`M${x+5} ${y+6}v${157-y}m6 0V${y+6}`} />
          </g>;
        })}
        <path fill={dark} d="M0 160H600V240H0Z" />
        <g stroke="#64ffdf" strokeWidth="1" opacity=".55">
          {[160, 165, 174, 187, 208, 235].map(y => <path key={y} d={`M0 ${y}H600`} />)}
          {Array.from({ length: 23 }, (_, i) => <path key={i} d={`M${198 + i*10} 160L${i*53-275} 240`} />)}
        </g>
      </>;
    case 'volcano':
      return <>
        <path fill={dark} d="M59 224 212 169 279 121 326 81 372 81 429 129 510 163 600 182V240Z" />
        <path fill="#ff6535" d="M306 98 326 81 372 81 421 123 367 96 385 135 432 155 382 145 344 91 322 126 306 129 274 169 235 193 272 159 298 119Z" />
        <path fill={light} d="M313 95 326 81H372L404 107 364 90 344 94 331 89 302 123Z" />
        {[0,1,2,3,4,5,6,7,8].map(i => <path key={i} fill="none" stroke={light} opacity=".73" strokeWidth="2" d={`M350 78q${(i-4)*13} -${38+i%4*15} ${(i-4)*27} -${i%2*10+28}`} />)}
      </>;
    case 'royal':
      return <g fill={dark}>
        <path d="M207 240 296 160 379 143 416 162 538 210 600 213V240ZM300 164v-71h31v31h13V76h29v42h18V97h26v72ZM293 93l22-34 22 34Zm44-17 22-48 21 48Zm47 21 20-38 20 38Z" />
        <path fill={light} d="M312 102h5v11h-5zm43-17h5v15h-5zm48 26h5v11h-5zm-50 45v-11a6 6 0 0 1 12 0v11z" />
        <path stroke={light} d="M359 38V15l18 5-18 5" />
      </g>;
    case 'ocean':
      return <>
        <path fill="#ffffff" d="M371 132 418 55V132Zm53 0V68l37 64Z" />
        <path fill={dark} d="M364 135h105l-12 12h-76ZM20 102l14-8 15 9-15-4z" />
        <path fill={middle} d="M0 134Q66 117 144 133T300 141T460 143T600 125V240H0Z" />
        <path fill="none" stroke={light} strokeWidth="2" opacity=".73" d="M41 155q65-23 133 2t129 3m-101 20q50 10 110-7t100-4m32 7q45 7 107-13" />
        <path fill={dark} d="M0 158q61-8 149 25t226 1 225-10v66H0Z" />
      </>;
    case 'cherry':
      return <>
        <path fill="none" stroke={dark} strokeWidth="8" d="M615 7 543 53 474 59 427 98 355 115M542 52 507 26 444 19M476 59 461 35M427 97 390 84" />
        {[[537,43],[502,23],[464,22],[426,98],[469,64],[391,84],[361,110],[567,31],[453,43],[501,53]].map(([x,y],n)=>
          <g key={n} transform={`translate(${x} ${y}) rotate(${n*17})`}>
            {[0,72,144,216,288].map(angle=><ellipse key={angle} transform={`rotate(${angle})`} cy="-10" rx="8" ry="12" fill={n%2 ? '#ffdfdf':'#ffacc2'} />)}
            <circle r="4" fill="#b84770" />
          </g>
        )}
      </>;
    case 'gold':
      return <>
        <path fill={middle} d="M91 185 243 50 395 185ZM300 184 429 103 574 184Z" />
        <path fill="#f7c467" d="M91 185 243 50 287 185ZM300 184 429 103 446 184Z" />
        <path fill={dark} d="M0 176Q98 223 286 182T600 178V240H0Z"/>
      </>;
    case 'valentine':
      return <>
        <g transform="translate(390 83)">
          <path fill="#852754" d="M0 45C-115-18-42-94 0-42 42-94 115-18 0 45Z" />
          <path fill="#ffccbe" d="M0 45C-56-16-17-66 0-42 17-66 56-16 0 45Z" />
          <path stroke={dark} strokeWidth="2" d="M-8 39 -5 61M8 39 5 61" />
          <path fill={dark} d="M-10 57H10L7 70H-7Z" />
        </g>
      </>;
    case 'god':
      return <>
        {[0,1,2,3,4,5].map(i=>
          <g key={i} transform={`translate(${220+i*48} ${65+Math.abs(i-2.5)*18})`}>
            <path fill={light} d="M-6-6H32V1H-6ZM-3 2H29V9H-3ZM0 10H26V156H0Z" />
            <path fill={middle} opacity=".48" d="M14 10H26V156H14ZM6 10H8V156H6Z" />
          </g>)}
        <path fill={light} d="M179 115 353 28 527 115 508 115 353 46 197 115Z" />
      </>;
  }
}

export const ThemeLandscape = memo(function ThemeLandscape({ id }: { id: string }) {
  const gradientId = useId();
  const [sky, horizon, light, far, middle, dark] = colours[id];
  const sunX = ['cherry', 'japan', 'valentine', 'royal', 'ocean'].includes(id) ? 180 : 393;
  return <svg className="theme-landscape" aria-hidden="true" viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
        <stop stopColor={sky}/><stop offset=".67" stopColor={horizon}/><stop offset="1" stopColor={far}/>
      </linearGradient>
    </defs>
    <rect width="600" height="240" fill={`url(#${gradientId})`} />
    <g fill={light} className="theme-light">
      <circle cx={sunX} cy="90" r="84" opacity=".08" />
      <circle cx={sunX} cy="90" r="66" opacity=".14" />
      <circle cx={sunX} cy="90" r="50" />
    </g>
    {id === 'arctic' && <path d="M-35 28Q110 198 273 48T625 70" stroke="#61ffcb" strokeWidth="32" opacity=".42" fill="none" />}
    <g fill="#fff5ce" opacity=".72">
      {Array.from({length: 28}, (_,i)=><circle key={i} cx={(i*59 + 20)%600} cy={(i*29+9)%125} r={i%3===0 ? 1.6 : .9} />)}
    </g>
    <path fill={far} d="M0 114 65 79 95 85 134 114 185 120 225 128 301 100 350 123 400 135 488 110 522 89 565 85 600 60V240H0Z" />
    <path fill={middle} opacity=".87" d="M0 120 86 139 141 152 224 177 301 165 382 180 491 121 536 146 600 116V240H0Z" />
    <Silhouette id={id} light={light} dark={dark} middle={middle} />
    {id !== 'cyber' && <path fill={dark} d="M0 160 112 185 186 210 273 204 334 213 410 201 499 191 600 152V240H0Z" />}
  </svg>;
});
