import { memo, useId } from 'react';
import './oceanMotion.css';

// Skies, horizon light, distant hills, near hills and foreground silhouettes.
const colours: Record<string, [string, string, string, string, string, string]> = {
  cherry: ['#904576', '#fec4c2', '#fff3de', '#c77994', '#984e7a', '#482840'],
  ocean: ['#087b9e', '#8de7dc', '#fff6cc', '#3aabba', '#137995', '#0d435d'],
  royal: ['#241447', '#b387f6', '#ffe3ff', '#8254bc', '#503583', '#271944'],
  gold: ['#a45429', '#ffe085', '#fff8c5', '#eea544', '#b96927', '#6a372c'],
  valentine: ['#7e2351', '#ff9c93', '#ffdfbf', '#d04e69', '#962b54', '#4b1c3d'],
  japan: ['#20365a', '#ffac81', '#ff624d', '#827080', '#414159', '#191c33'],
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
        <path fill={dark} d="M20 102l14-8 15 9-15-4z" />
        <path fill={middle} d="M0 134Q66 117 144 133T300 141Q470 135 600 125V240H0Z" />
        <g className="ocean-sailboat">
          <g className="ocean-hull">
            <path stroke={dark} strokeWidth="1.8" d="M421 49v88" />
            <path fill="#fb795a" d="M420 49v10l-19-5Z" />
            <path fill="#fffef4" d="M371 130Q400 101 418 56V130Zm54 0V68q13 38 37 62Z" />
            <path fill="#d8eff2" d="M371 130q30-9 47-74v74Z" opacity=".55" />
            <path fill={dark} d="M364 134q56 4 105-1l-12 15h-76Z" />
            <path stroke={light} strokeWidth="1.5" d="M377 137q43 4 83-1" />
          </g>
          <path fill={middle} d="M351 144q15-4 45 0t54 0 34 0v10H351Z" />
          <path className="ocean-wake" fill="none" stroke="#dcfffc" strokeLinecap="round" strokeWidth="2" d="M351 144q15-4 45 0t54 0 34 0m-99 5h31m9 0h21" />
        </g>
        <path fill="none" stroke={light} strokeWidth="2" opacity=".63" d="M41 155q65-23 133 2t129 3m209-7q19 1 39-4" />
        <path fill={dark} opacity=".6" d="M0 158q61-8 149 25t226 1 225-10v66H0Z" />
        <g className="ocean-shoal">
          {[[262,183,1],[335,170,.82],[365,187,.6],[455,170,.7]].map(([x,y,size],i)=>
            <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
              <path fill={['#ffa973','#8ce2f4','#f8cd76','#a1f4ce'][i]} d="M-10 0Q-3-12 13 0-3 11-10 0L-18 6-16 0-18-6Z" />
              <circle fill={dark} cx="6" cy="-1" r="1.3" />
              <circle fill="none" stroke="#cff9fc" cx="17" cy="-8" r="2.1" />
            </g>
          )}
        </g>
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
  if (id === 'forge') {
    return <img className="theme-classic-preview" src={`${import.meta.env.BASE_URL}theme-previews/forge.webp`} width="512" height="200" alt="" />;
  }
  if (id === 'cyber') {
    return <svg className="theme-landscape" aria-hidden="true" viewBox="0 0 600 240" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#061725" /><stop offset=".78" stopColor="#14575e" />
        </linearGradient>
      </defs>
      <rect width="600" height="240" fill={`url(#${gradientId})`} />
      <circle cx="360" cy="80" r="25" fill="#9edcd3" />
      <path fill="#0c343f" d="M0 160H65V133H126V153H161V104H202V145H221V130H255V164H307V147H355V158H399V114H455V149H505V128H560V166H600V240H0Z" />
      <path fill="#071d2a" d="M0 144H81V175H171V152H231V169H264V115H300V180H373V165H421V86H456V135H481V180H532V154H600V240H0Z" />
      <path stroke="#75d9c4" opacity=".8" strokeWidth="3" d="M274 129h6m5 0h6m-17 11h6m151-40h6m0 12h6m-11 26h6m29 14h6" />
    </svg>;
  }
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
    <path fill={dark} d="M0 160 112 185 186 210 273 204 334 213 410 201 499 191 600 152V240H0Z" />
  </svg>;
});
