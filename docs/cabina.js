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
 $('.radio').dataset.finish=id
 $('.shell img').src='tx15-max-'+id+'.jpg'
 $('.shell img').alt='RadioMaster TX15 Max '+b.ariaLabel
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
 $('#example').href='Cabina-TX15.html?r=R17'+el.dataset.href
 $('#example img').src=el.dataset.img+'.png'
 $('#example img').alt=el.querySelector('summary').textContent
}

let girl=0,sky=0,lcd="tx",paused=matchMedia("(prefers-reduced-motion: reduce)").matches
const film=$('#df-film')
function showPilot(){
 const id=sky*3+girl
 $('#try-df').href='Cabina-TX15.html?r=R17&piloto='+id+'#dragonfly'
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
