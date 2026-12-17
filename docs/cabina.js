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
 try{localStorage.setItem('tx15.viewer.finish',id)}catch{}
})
group('data-color',b=>{
 $('#face').src=$('.lcd').src='cv'+b.dataset.color+'.png'
 $('#face').alt='Carátula '+b.textContent
 document.documentElement.style.setProperty('--led',b.style.getPropertyValue('--hue'))
})
for(const el of document.querySelectorAll('.steps details'))el.ontoggle=()=>{
 if(!el.open)return
 $('#example').href='Cabina-TX15.html?r=R17b'+el.dataset.href
 $('#example img').src=el.dataset.img+'.png'
 $('#example img').alt=el.querySelector('summary').textContent
}

let girl=0,sky=0,lcd="tx",paused=matchMedia("(prefers-reduced-motion: reduce)").matches
const film=$('#df-film')
function showPilot(){
 const id=sky*3+girl
 $('#try-df').href='Cabina-TX15.html?r=R17b&piloto='+id+'#dragonfly'
 film.ariaLabel=Dragonfly.names[girl]+' en '+Dragonfly.worlds[sky]
 $('#freeze').textContent=paused?'Reproducir':'Pausar'
 $('#freeze').ariaLabel=$('#freeze').textContent+' animación'
 Dragonfly.paint(film,id,lcd,!paused)
}
group('data-girl',b=>{girl=+b.dataset.girl;showPilot()})
group('data-sky',b=>{sky=+b.dataset.sky;showPilot()})
group('data-lcd',b=>{lcd=b.dataset.lcd;showPilot()})
$('#freeze').onclick=()=>{paused=!paused;showPilot()}
showPilot()

// The visual order rotates separately from the accessible model selector.
const catalog=[
 ['Beta R17','3,5″ · 480 × 320 · ELRS interno','Descargar TX15','#tx15','Probar visor','Cabina-TX15.html?r=R17b'],
 ['Beta R18','4,3″ · 480 × 272','Descargar V15','#v15','Guía V15','v15.html'],
 ['En desarrollo','5″ · 800 × 480 · Sin prueba física','Ver estado','#mk3'],
 ['En desarrollo','5″ · 800 × 480 · Sin prueba física','Ver estado','#mk3']
]
let picked=0
const choices=Array.from(document.querySelectorAll('[data-choice]'))
function pick(n){
 picked=(n+catalog.length)%catalog.length
 const [version,spec,name,url,guide,guideUrl]=catalog[picked]
 choices.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===picked)))
 for(const el of document.querySelectorAll('[data-radio]'))el.dataset.place=(+el.dataset.radio-picked+catalog.length)%catalog.length
 $('.status b').textContent=version
 $('.status span').textContent=spec
 $('.spec .finish').hidden=picked!==0
 const cta=$('.spec .solid'),aux=$('.spec .down')
 cta.firstChild.data=name+' '
 cta.href=url
 aux.hidden=!guide
 if(guide){aux.firstChild.data=guide+' ';aux.href=guideUrl}
}
$('.spec .solid').addEventListener('click',()=>{if(picked>1)$('#mk3').open=true})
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
for(const picture of document.querySelectorAll('.shell img')){
 const vector=picture.parentElement.querySelector('.outline')
 const update=()=>{
   picture.hidden=picture.complete&&!picture.naturalWidth
   vector.toggleAttribute('hidden',picture.complete&&picture.naturalWidth>0)
 }
 picture.addEventListener('load',update)
 picture.addEventListener('error',update)
 update()
}
