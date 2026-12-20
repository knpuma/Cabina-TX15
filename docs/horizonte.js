// Vista previa ligera del horizonte de Instrumentos. No abre la emisora ni carga el visor completo.
(() => {
  const link = document.querySelector('#example')
  const tab = document.querySelector('.steps [data-img="horizonte"]')
  const pause = document.querySelector('#flight-pause')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)')
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox','0 0 480 320')
  svg.setAttribute('aria-hidden','true')
  svg.setAttribute('focusable','false')

  const arc = Array.from({length:13},(_,i) =>
    `<path transform="rotate(${(i-6)*10})" d="M0 -116v${i%3?7:13}"/>`).join('')
  const marks = Array.from({length:13},(_,i) => {
    const n=(6-i)*5, w=n%10?20:38
    if(!n)return ''
    return `<g transform="translate(0 ${-n*3})" data-level="${n}">
      <path d="M${-w} 0H${w}" stroke="#ffffffba" stroke-width="1.4"/>
      ${n%10?'':`<text x="${w+6}" y="4" font-size="11" font-weight="600">${n}</text>`}
    </g>`
  }).join('')
  const cards = ['ALABEO','CABECEO','VELOCIDAD','ALTITUD'].map((title,i) =>
    `<g transform="translate(${i%2?354:19} ${i<2?60:242})">
       <rect width="107" height="59" rx="11" fill="#050d19" fill-opacity=".91"/>
       <text x="10" y="20" font-size="12" fill="#c2ff84">${title}</text>
       <text x="10" y="47" font-size="24" font-weight="770" letter-spacing="-.75"><tspan data-value=""></tspan><tspan dx="3" font-weight="570" letter-spacing="0" font-size="12.72" fill="#b7c4d7">${['°','°','km/h','m'][i]}</tspan></text>
     </g>`).join('')
  svg.innerHTML=`
    <defs>
      <linearGradient id="demo-sky" x2="0" y2="1"><stop stop-color="#023265"/><stop offset="1" stop-color="#187dc1"/></linearGradient>
      <linearGradient id="demo-ground" x2="0" y2="1"><stop stop-color="#564639"/><stop offset="1" stop-color="#261d21"/></linearGradient>
      <clipPath id="demo-clip"><rect x="8" y="49" width="464" height="263" rx="13"/></clipPath>
    </defs>
    <rect width="480" height="320" fill="#050a12"/>
    <g fill="#f5f8ff" font-weight="700" stroke-linecap="round" stroke-linejoin="round">
      <path d="M24 30l-5.25-5.25L24 19.5" stroke="#c2ff84" stroke-width="1.7" fill="none"/>
      <text x="39" y="31" font-size="18" font-weight="780">Nazgul F5</text>
      <text data-elapsed="" x="238" y="35" text-anchor="middle" font-size="30" font-weight="780" letter-spacing="-1"/>
      <rect x="296" y="13" width="82" height="24" rx="12" fill="#c2ff84" opacity=".09"/>
      <text x="337" y="29.2" fill="#c2ff84" font-size="12" text-anchor="middle">ELRS</text>
      <rect x="386" y="11" width="84" height="28" rx="14" fill="#172337"/>
      <rect x="396" y="19" width="21" height="12" rx="3" fill="none" stroke="#baff91" stroke-width="1.5"/>
      <rect x="398" y="21" width="14" height="8" rx="1" fill="#baff91"/>
      <rect x="419" y="22" width="2" height="6" rx="1" fill="#baff91"/>
      <text x="461" y="30" text-anchor="end" fill="#baff91" font-size="14">8,1 V</text>
      <g clip-path="url(#demo-clip)">
        <g transform="translate(240 181)">
          <g data-plane="">
            <rect x="-400" y="-350" width="800" height="351" fill="url(#demo-sky)"/>
            <rect x="-400" width="800" height="350" fill="url(#demo-ground)"/>
            <path d="M-400 0H400" stroke="#f5f8ff" stroke-width="2"/>${marks}
          </g>
          <g stroke="#f5f8ff" stroke-width="2">${arc}</g>
          <path data-pointer="" d="M0 -103l-6 10h12Z" fill="#ffcc75"/>
          <g fill="none"><path d="M-76 0h44l8 9 M76 0H32l-8 9" stroke="#172414" stroke-width="6"/>
          <path d="M-76 0h44l8 9 M76 0H32l-8 9" stroke="#deff7a" stroke-width="3.5"/></g>
          <circle r="5" fill="#deff7a" stroke="#142923" stroke-width="2"/>
        </g>
        ${cards}
        <rect x="175" y="267" width="130" height="30" rx="15" fill="#050d19" fill-opacity=".92"/>
        <text x="240" y="286.9" fill="#ff7679" font-size="14" text-anchor="middle">ARMADO</text>
      </g>
    </g>`
  const plane=svg.querySelector('[data-plane]'), pointer=svg.querySelector('[data-pointer]')
  const ticks=Array.from(svg.querySelectorAll('[data-level]'))
  const fields=[...svg.querySelectorAll('[data-value]'),svg.querySelector('[data-elapsed]')]
  const pad=x=>String(x).padStart(2,'0')
  const nearest=x=>Math.sign(x)*Math.round(Math.abs(x))
  const roll=t=>nearest(24*Math.sin(t*.73)), rawPitch=t=>nearest(-11*Math.cos(t*.62))
  const pitch=t=>-rawPitch(t)
  function draw(ms){
    // Igual que «En vuelo» del visor. Las cifras indican la última muestra de 100 ms.
    const t=ms/1000, stamp=Math.floor(ms/100)/10, u=(ms%100)/100
    const bank=roll(stamp-.1)*(1-u)+roll(stamp)*u
    const tilt=pitch(stamp-.1)*(1-u)+pitch(stamp)*u
    const speed=Math.hypot(215/15*Math.cos(t/15),155/9*Math.cos(t/9))*3.6
    const clock=pad(Math.floor(t/60)%100)+':'+pad(Math.floor(t)%60)
    const values=[roll(stamp),pitch(stamp),Math.round(speed),Math.round(38+9*Math.sin(t*.29)),clock]
    fields.forEach((node,i)=>{
      const value=String(values[i])
      if(node.textContent!==value)node.textContent=value
    })
    plane.setAttribute('transform',`rotate(${-bank}) translate(0 ${tilt*3})`)
    pointer.setAttribute('transform',`rotate(${-bank})`)
    for(const tick of ticks){
      const hide=Math.abs(+tick.dataset.level-tilt)>22
      if(hide!==tick.hasAttribute('display')){
        if(hide)tick.setAttribute('display','none')
        else tick.removeAttribute('display')
      }
    }
  }

  let visible=false, paused=reduce.matches, elapsed=87000, start=0, due=0, frame=0
  function loop(now){
    if(now>=due){
      draw(elapsed+Math.max(0,now-start))
      due=Math.max(due+40,now)
    }
    frame=requestAnimationFrame(loop)
  }
  function sync(){
    const active=tab.open
    link.classList.toggle('show-horizon',active)
    pause.textContent=paused?'Reproducir':'Pausar'
    const run=visible&&active&&!paused&&!document.hidden
    if(run&&!frame){
      start=due=performance.now()
      frame=requestAnimationFrame(loop)
    }else if(!run&&frame){
      elapsed+=performance.now()-start
      cancelAnimationFrame(frame)
      frame=0
    }
  }
  draw(elapsed)
  link.append(svg)
  pause.hidden=false
  pause.onclick=()=>{paused=!paused;sync()}
  reduce.addEventListener('change',()=>{paused=reduce.matches;sync()})
  tab.addEventListener('toggle',sync)
  document.addEventListener('visibilitychange',sync)
  if('IntersectionObserver' in window){
    new IntersectionObserver(entries=>{visible=entries[entries.length-1].isIntersecting;sync()}).observe(link)
  }else visible=true
  sync()
})()
