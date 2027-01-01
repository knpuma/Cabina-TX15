const $=s=>document.querySelector(s)
function group(key,select){
 const buttons=document.querySelectorAll('button['+key+']')
 for(const b of buttons)b.onclick=()=>{
  for(const item of buttons)item.setAttribute('aria-pressed',String(item===b))
  select(b)
 }
}
group('data-metal',b=>{
 const id=b.dataset.metal
 $('.tx').dataset.finish=id
 $('.tx .shell img').src='tx15-max-'+id+'.jpg'
 $('.tx .shell img').alt='RadioMaster TX15 Max '+b.ariaLabel
 $('.finish span').textContent=b.ariaLabel
 if(!picked)guide(0)
 try{localStorage.setItem('tx15.viewer.finish',id)}catch{}
})
group('data-color',b=>{
 $('#face').dataset.theme=$('.lcd').dataset.theme=b.dataset.color
 $('#face').parentElement.ariaLabel='Carátula '+b.textContent
 document.documentElement.style.setProperty('--led',b.style.getPropertyValue('--hue'))
})
for(const el of document.querySelectorAll('.steps details'))el.ontoggle=()=>{
 if(!el.open)return
 $('#example').href='Cabina-TX15.html?r=R31'+el.dataset.href
 $('#example img').src=el.dataset.img+'.png?v=R31'
 $('#example img').alt=el.querySelector('summary').textContent
}

let girl=0,sky=0,lcd="tx",paused=matchMedia("(prefers-reduced-motion: reduce)").matches
const film=$('#df-film')
function showPilot(){
 const id=sky*3+girl
 $('#try-df').href='Cabina-TX15.html?r=R31&piloto='+id+'#dragonfly'
 film.ariaLabel=Dragonfly.names[girl]+' en '+Dragonfly.worlds[sky]
 $('#freeze').textContent=paused?'Reproducir':'Pausar'
 $('#freeze').ariaLabel=$('#freeze').textContent+' animación'
 Dragonfly.paint(film,id,lcd,!paused)
}
group('data-girl',b=>{girl=+b.dataset.girl;showPilot()})
group('data-sky',b=>{sky=+b.dataset.sky;showPilot()})
$('#lcd').onchange=()=>pick($('#lcd').selectedIndex)
$('#freeze').onclick=()=>{paused=!paused;showPilot()}
showPilot()

// The visual order rotates separately from the accessible model selector.
const catalog=[
 ['Firmware R31','3,5″ · 480 × 320 · ELRS interno','TX15 Max','tx','tx15'],
 ['Firmware R31','4,3″ · 480 × 272','V15 Ultra','v','v15'],
 ['Firmware R31','5″ · 800 × 480','TX16S MK3 Max','max','max'],
 ['Firmware R31','3,5″ · 480 × 320','Jumper T15','tx','t15'],
 ['Firmware R31','4,3″ · 480 × 272','Jumper T16','v','t16']
]
const guides=Array.from(document.querySelectorAll('[data-guide]'))
const txStep=$('#entry').textContent
const previews=Array.from(document.querySelectorAll('.fan [data-radio]'))
function guide(i){
 const [revision,spec,model,mode]=catalog[i]
 guides.forEach((g,n)=>g.setAttribute('aria-pressed',String(n===i)))
 $('#device-name').textContent=model
 $('#rev').textContent=revision+' · '+spec.split(' · ')[1]
 $('#device-link').href=i===1?'v15.html':'compatibilidad.html'
 $('#device-link').textContent=i===1?'Guía completa de la V15 →':'Versiones compatibles →'
 $('#chord').textContent=i===0?'Mantén el USB conectado':'Desconecta el USB tras la expulsión'
 $('#entry').textContent=i===0?txStep:'Apaga la '+model+' sin el cable. Mantén '+(i===1?'T4 y T1':'los dos trims horizontales')+' hacia el centro y pulsa el encendido habitual el tiempo que indica la aplicación. Suelta los botones al arrancar. Conecta el USB cuando aparezca «Plug USB cable».'
 const jumper=i>=3
 $('#jumper-guide').hidden=!jumper
 $('.procedure').hidden=jumper
 $('#device-link').hidden=false
 $('#jumper-board').textContent=i===3?'Abre Versión y comprueba la placa de tu Jumper. Esta guía sirve para T15, T15 Pro, T15 H7 y T22.':'Comprueba en Versión si tu placa es T16, T18 o T18 H7. Los gestos requieren una pantalla táctil compatible.'
 $('#jumper-format').textContent=i===3?'La T15 usa BIN. La T15 Pro, la T15 H7 y la T22 usan UF2. Sigue el procedimiento que indique Cabina para tu placa.':'La T16 y la T18 usan BIN. La T18 H7 usa UF2. Sigue el apartado de tu placa.'
 const art=previews[i].cloneNode(true)
 art.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'))
 art.querySelectorAll('defs').forEach(n=>n.remove())
 art.removeAttribute('data-radio')
 art.removeAttribute('data-place')
 const screen=art.querySelector('canvas'),source=previews[i].querySelector('canvas')
 if(screen&&source)screen.getContext('2d').drawImage(source,0,0)
 $('#device-art').replaceChildren(art)
 lcd=mode
 $('#lcd').selectedIndex=i
 $('.df-frame').style.aspectRatio={tx:'480 / 320',v:'480 / 272',max:'800 / 480'}[mode]
 showPilot()
}
let picked=0
const choices=Array.from(document.querySelectorAll('[data-choice]'))
function pick(n){
 picked=(n+catalog.length)%catalog.length
 const [version,spec]=catalog[picked]
 choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===picked)))
 for(const el of document.querySelectorAll('[data-radio]'))el.dataset.place=(+el.dataset.radio-picked+catalog.length)%catalog.length
 $('.status b').textContent=version
 $('.status span').textContent=spec
 $('.spec .finish').hidden=picked!==0
 const aux=$('.spec .down')
 aux.firstChild.data=picked===0?'Probar visor ':picked>=3?'Ver detalles ':'Cómo instalar '
 aux.href=picked===0?'Cabina-TX15.html?r=R31':'#instalar'
 guide(picked)
}
guides.forEach((btn,i)=>btn.onclick=()=>pick(i))
function fromLink(){
 const id=location.hash==='#mk3'?'max':location.hash.slice(1)
 const index=catalog.findIndex(item=>item[4]===id)
 if(index!==-1)pick(index)
 if(['ayuda-mapa','ayuda-copia','ayuda-betaflight','ayuda-motores','cortes-motores','diagnostico-motores'].includes(id)){
   const help=document.getElementById(id)
   help.open=true
   requestAnimationFrame(()=>help.scrollIntoView({block:'start'}))
 }
}
pick(0)
fromLink()
window.addEventListener('hashchange',fromLink)
window.addEventListener('load',()=>guide(picked))
setInterval(()=>{
 const dst=$('#device-art canvas'),src=previews[picked].querySelector('canvas')
 if(!document.hidden&&dst&&src){
  dst.getContext('2d').drawImage(src,0,0)
  if(src.ariaLabel)dst.ariaLabel=src.ariaLabel
 }
},1000)
choices.forEach((b,i)=>{
 b.onclick=()=>pick(i)
 b.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
  e.preventDefault()
  pick(e.key==='End'?choices.length-1:e.key==='Home'?0:i+(e.key==='ArrowRight'?1:-1))
  choices[picked].focus()
 }
})

for(const el of document.querySelectorAll('[data-step]'))el.onclick=()=>pick(picked+Number(el.dataset.step))
let startX=null
const fan=$('.fan')
fan.addEventListener('pointerdown',e=>{if(e.isPrimary){startX=e.clientX;fan.setPointerCapture(e.pointerId)}})
fan.addEventListener('pointercancel',()=>startX=null)
fan.addEventListener('pointerup',e=>{
 if(startX===null||!e.isPrimary)return
 const dx=e.clientX-startX
 startX=null
 if(Math.abs(dx)>28)pick(picked+(dx<0?1:-1))
 else {
  const part=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-radio]')
  if(part&&picked===0&&part.dataset.radio==='0')location.href=$('.spec .down').href
  else if(part)pick(+part.dataset.radio)
 }
})
for(const picture of document.querySelectorAll('.fan .shell img')){
 const vector=picture.parentElement.querySelector('.outline')
 if(!vector){
   const frame=picture.closest('.frame')
   if(!frame)continue
   const complete=()=>{
     frame.classList.toggle('ready',picture.complete&&picture.naturalWidth>0)
     if(previews[picked].contains(picture))guide(picked)
   }
   picture.addEventListener('load',complete)
   picture.addEventListener('error',complete)
   complete()
   continue
 }
 const update=()=>{
   picture.hidden=picture.complete&&!picture.naturalWidth
   vector.toggleAttribute('hidden',picture.complete&&picture.naturalWidth>0)
   if(previews[picked].contains(picture))guide(picked)
 }
 picture.addEventListener('load',update)
 picture.addEventListener('error',update)
 update()
}
