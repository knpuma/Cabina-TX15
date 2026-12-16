// Dragonfly FPV · shared articulated animation for the collection and the radio
const Dragonfly=(()=>{
const $=s=>document.querySelector(s),tau=Math.PI*2,S=Math.sin,C=Math.cos
const worlds=['Original','Glaciar','Abismo','Distrito','Hangar'],tones=['#ff96bc','#7cc3ff','#4af6d2','#cb95ff','#ffbc5f'],ink=['#320e22','#041835','#04232a','#1a092e','#2a1406']
const names=['Vega','Kira','Alba'],types=['Acrobacia','Freestyle','Aviación']
const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
const logo=new Image(),sprites=[],bands=[],plates=[],loads=[]
logo.src="dragonfly/club.jpg"
function prepare(src){let img=new Image();img.src=src;return img.decode().then(()=>img)}
function text(c,s,x,y,n,color='#fff',weight=700,align='left',italic=false){
 c.font=(italic?'italic ':'')+weight+' '+n+'px Inter, sans-serif';c.textAlign=align;c.fillStyle=color;c.fillText(s,x,y)
}
function path(c,d,color,width=1){c.lineCap='round';c.lineJoin='round';c.lineWidth=width;c.strokeStyle=color;c.stroke(new Path2D(d))}
function box(c,x,y,w,h,r,fill,border){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(border){c.strokeStyle=border;c.lineWidth=.85;c.stroke()}}
function dot(c,x,y,r,color){c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill()}
function gradient(c,x,y,u,v,colors){let g=c.createLinearGradient(x,y,u,v);colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g}
// Coordinates refer to the unscaled production sprite sheet.
// [centre of snout, crop, outer and inner sockets of both rear legs]
const rigs=[
[[355,289,0,0,628,590,207,399,258,454,423,460,483,408],[948,294,660,0,584,583,788,407,842,464,1023,467,1083,411],[297,866,0,612,629,600,135,1013,194,1072,372,1083,439,1025]],
[[351,317,0,0,618,600,200,435,255,489,411,499,470,450],[942,318,657,0,579,600,794,442,850,495,1007,498,1070,452],[302,900,0,620,611,624,158,1071,214,1119,374,1124,435,1077]],
[[353,316,0,0,620,596,206,440,263,498,404,503,477,452],[938,315,644,0,594,596,804,448,861,499,1017,504,1080,452],[272,883,0,605,560,645,111,1026,171,1079,382,1073,422,1037]],
[[359,293,0,0,615,591,215,431,272,478,421,485,483,431],[941,292,645,0,600,595,795,432,853,486,1013,486,1080,435],[316,885,0,615,625,607,173,1059,233,1110,376,1118,440,1065]],
[[346,301,0,0,620,595,194,420,249,475,422,483,490,419],[934,300,655,0,592,596,784,429,844,481,1015,478,1079,427],[305,881,0,622,603,610,149,1055,203,1111,379,1116,450,1057]]]
const props=[
[[636,649,609,169],[633,822,615,222],[649,1052,581,156]],
[[626,685,627,210],[609,929,330,210],[929,953,325,176]],
[[590,676,663,202],[563,889,366,256],[925,914,326,204]],
[[626,711,625,192],[604,947,355,213],[955,960,295,231]],
[[623,667,598,221],[603,912,350,222],[932,951,322,151]]]
function part(img,r,poly){
 const [x,y,w,h]=r,a=make(w,h),c=a.getContext('2d')
 c.save();c.translate(-x,-y);if(poly)c.clip(new Path2D(poly));c.drawImage(img,0,0,1254,1254);c.restore()
 return a
}
function rig(img,id){
 const w=Math.floor(id/3),k=id%3,[x,y,l,t,b,h,...p]=rigs[w][k],body=part(img,[l,t,b,h])
 const legs=[],ctx=body.getContext('2d')
 for(let j=0;j<2;j++){
 let [a,e,f,g]=p.slice(4*j,4*j+4),z=j?1:-1
 let px=(a+f)/2,py=(e+g)/2
 // Keep each hoof behind its socket. Limit the right leg to the space before the braid.
 const edge=j&&k===2?[482,470,452,473,491][w]:px+z*131
 const outer=j?f:a,top=j?g:e,inner=j?a:f,bottom=j?e:g
 const outline=(bleed)=>'M'+[inner-bleed*z,bottom-bleed]+' Q'+[px-z*7-bleed*z,py+7-bleed,outer-bleed*z*1.55,top-bleed*.48]+' L'+[outer+z*17,top+1+bleed*.08]+' L'+[edge,top+41]+' L'+[edge,py+113]+' L'+[inner+z*25,py+113]+' Z'
 let cut=outline(0),area=outline(7),ax=Math.floor(px-134),ay=Math.floor(py-92)
 if(id===8&&j===1){cut='M392,1074 L423,1037 L452,1063 L452,1139 L399,1137 Q407,1100 392,1074Z';area='M385,1069 L421,1029 L452,1063 L452,1139 L393,1137 L385,1069Z'}
 legs.push({image:part(img,[ax,ay,268,221],area),x:px-x,y:py-y,l:ax-px,t:ay-py})
 ctx.save();ctx.translate(-l,-t);ctx.clip(new Path2D(cut));ctx.clearRect(0,0,1254,1254);ctx.restore()
 }
 return {body,dx:l-x,dy:t-y,legs}
}
function gear(img,w){
 let r=props[w]
 // The drone's prop tips and the scarf occupy adjacent cells of some sheets.
 const droneMask=[null,'M628 916H914L931 1111L890 1145H583L587 1086L617 1040Z',null,'M634 952H947L956 1156H600V1078L629 1044Z','M611 921H943V1128H601Z'][w]
 return [part(img,r[0]),part(img,r[1],droneMask),part(img,r[2],w===1?'M941 965H1254V1132H944L912 1045Z':null)]
}
function wing(c,img,side,lower,t){
 const beat=t*7+(lower?.8:0),angle=(lower?.265:-.445)+.24*S(beat)
 c.save();c.translate(66*side,-3);c.scale(side,1);c.rotate(angle)
 const len=(lower?286:383)*(1-.18*(1-C(beat)))
 c.globalAlpha=.91;c.drawImage(img,-5,-len*.124,len,len*.25);c.restore()
}
function fly(c,img,w,t){
 const u=C(t),v=S(t)
 c.save();c.translate(286*u,139+51*S(2*t)+13*S(4*t));c.rotate(-.223*v+.097*S(3*t))
 const width=181+31*v,height=width*img.height/img.width
 c.drawImage(img,-width/2,-height/2,width,height)
 const glow=['#8dfdff','#3cdfff','#42ffd6','#f574ff','#46ffff'][w]
 for(let j=0;j<2;j++)for(let s of [-1,1]){
 const x=width*s*(j?.309:.28),y=height*(j?.105:-.338)
 c.save();c.translate(x,y);c.scale(1,.19);c.rotate(t*(s===1?22:-22)+j)
 c.globalAlpha=.37;c.beginPath();c.ellipse(0,0,width*.153,width*.039,0,0,tau);c.fillStyle=glow;c.fill();c.restore()
 }
 c.shadowBlur=7;c.shadowColor=glow;dot(c,0,height*.124,3.8+1.6*S(9*t),glow);c.restore()
}
function pilot(c,id,t){
 const k=id%3,w=Math.floor(id/3),[feather,drone,scarf]=bands[w],model=sprites[id],{body,dx,dy,legs}=model
 t=t*tau+(.69*w+.38*k)
 c.save()
 c.translate((k===2?47:k===0?10:0)+13*S(t),7+13*S(t*2+.32*k))
 c.rotate((k===1?.108:.134)*S(t)+(k===0?-.048:k===2?.045:0))
 if(k===0)for(let s of [-1,1]){wing(c,feather,s,true,t);wing(c,feather,s,false,t)}
 if(k===2){
 const slit=w===2?160:38
 for(let j=0;j<2;j++){c.save();c.translate(-78,slit);c.scale(-1,1);c.rotate(-.08+.189*S(t*3+j*.85)+j*.264)
 let len=365-51*j;c.drawImage(scarf,0,-38,len,j?65:88);c.restore()}
 }
 legs.forEach((leg,j)=>{c.save();c.translate(leg.x,leg.y);c.rotate((j?1:-1)*(.069+.201*S(t*(k===0?3:2)+j*2.15)));c.drawImage(leg.image,leg.l,leg.t);c.restore()})
 c.drawImage(body,dx,dy)
 if(k===1){
 c.save();c.globalCompositeOperation='screen'
 for(let i=0;i<19;i++){const x=i*10-90,y=-45-(x*x)*.0015,h=4+13*(1+S(t*6+i*.92))*Math.abs(S(t*2-.5*i))
 box(c,x-2.2,y-h/2,4.4,h,2,i<9?'#56fcffe0':'#ff9cf8df')}
 c.restore()
 }
 if(k!==1){
 const p=(t*2/tau)%1
 if(p<.36){
 const x=-119+p*620,y=-57-15*C(8*p)
 c.save();c.globalAlpha=S(p/.36*Math.PI);c.globalCompositeOperation='screen'
 const shine=c.createRadialGradient(x,y,0,x,y,27);shine.addColorStop(0,'white');shine.addColorStop(1,'#a8eaff00')
 dot(c,x,y,27,shine);c.translate(x,y);c.rotate(p*4);c.fillStyle='#fff'
 for(let i=0;i<2;i++){c.beginPath();c.ellipse(0,0,2,20,0,0,tau);c.fill();c.rotate(Math.PI/2)}
 c.restore()}
 }
 c.restore()
 if(k===1)fly(c,drone,w,t)
}
function sky(c,id,width,height,home=false){
 const w=Math.floor(id/3),img=plates[id],scale=Math.max(width/img.width,height/img.height)
 const sw=scale*img.width,sh=scale*img.height
 c.fillStyle=ink[w];c.fillRect(0,0,width,height)
 c.drawImage(img,(width-sw)/2,(height-sh)/2,sw,sh)
 c.fillStyle=gradient(c,0,0,0,height,['#05051755','#09092011','#07092022','#02031288'])
 c.fillRect(0,0,width,height)
 if(home){c.fillStyle=gradient(c,0,0,width*.76,0,[ink[w],ink[w]+'f2',ink[w]+'bc',ink[w]+'00']);c.fillRect(0,0,width,height)}
}
// Union of the animated silhouettes over one cycle.
const bounds=[[-427,436,-291,275],[-376,371,-278,276],[-398,358,-244,322],[-425,433,-300,278],[-376,369,-280,278],[-402,356,-262,329],[-425,435,-309,278],[-373,375,-273,282],[-396,325,-271,387],[-427,435,-298,291],[-373,373,-258,295],[-393,360,-244,329],[-425,435,-309,285],[-376,369,-284,291],[-400,344,-242,338]]
function place(c,id,t,x,y,width,height,minHeight=0){
 const [l,r,u,b]=bounds[id],h=Math.min(width/(r-l+16),height/Math.max(minHeight,b-u+16))
 c.save();c.translate(x-(r+l)*h/2,y-(u+b)*h/2);c.scale(h,h);pilot(c,id,t);c.restore()
}
function drawCard(canvas,id,time){
 let c=canvas.getContext('2d')
 c.setTransform(1,0,0,1,0,0);c.imageSmoothingQuality='high'
 sky(c,id,canvas.width,canvas.height)
 place(c,id,time,canvas.width*.5,canvas.height*.5,canvas.width-20,canvas.height-20,646)
}
function dragon(c,x,y,width){
 c.save();c.beginPath();c.roundRect(x,y,width,width*.74,5);c.clip()
 c.globalCompositeOperation="screen";c.drawImage(logo,323,394,612,487,x,y,width,width*.74);c.restore()
}
const glyphs=[
'M0 0 L0 -9 M-2 2L-8 7 M2 2L8 7 M0 0 m-2 0a2 2 0 1 1 4 0a2 2 0 1 1 -4 0 M-1 -5Q-4 -9 0 -9 M-4 3Q-10 3 -8 7M5 4Q10 3 8 7',
'M-9 0H-5L-2 -7L2 7L5 0H9',
'M-7 -7H-2V-2H-7ZM2 -7H7V-2H2ZM-7 2H-2V7H-7ZM2 2H7V7H2Z',
'M-8 -5H0M4 -5H8M2 -7V-3M-8 0H-6M-2 0H8M-4 -2V2M-8 5H1M5 5H8M3 3V7',
'M-6 -6L-3 -5L-1 -8H1L3 -5L6 -6L7 -4L6 -1L8 1L7 3L5 4L4 7H2L0 6L-3 7L-5 5L-5 3L-8 2V-1L-6 -3ZM-3 0a3 3 0 1 1 6 0a3 3 0 1 1 -6 0']
function home(canvas,id,time,v=v15,ratio=2){
 const w=Math.floor(id/3),tone=tones[w],h=v?272:320
 if(canvas.height!==h*ratio||canvas.width!==480*ratio){canvas.width=480*ratio;canvas.height=h*ratio}
 const c=canvas.getContext('2d')
 c.setTransform(ratio,0,0,ratio,0,0);c.imageSmoothingQuality='high'
 sky(c,id,480,h,true)
 place(c,id,time,351,v?94:108,241,v?132:158)
 c.fillStyle=gradient(c,0,h*.56,0,h,[ink[w]+'00',ink[w]+'de',ink[w]])
 c.fillRect(0,h*.56,480,h*.44)
 dot(c,20,16,3.8,'#ffb376');text(c,'SIN DATOS',29,21,14,'#ffe7bb',800);text(c,new Date().toTimeString().slice(0,5),306,20,11)
 text(c,'TX — V',380,21,14);box(c,438,9,16,12,2,'#0000','#fff');box(c,456,12,2,6,1,'#fff')
 const y=v?34:42
 dragon(c,13,y,51)
 text(c,'Dragonfly',69,y+19,19,'#64ffff',850,'left',true);text(c,'FPV',170,y+19,19,'#fe81ef',850,'left',true)
 text(c,'F E M A L E   P I L O T S',70,y+34,9,'#fff',700)
 text(c,'MODELO1',19,v?100:111,21,'#fff',650)
 text(c,'00:00',16,v?150:173,v?48:50,'#fff',850);text(c,'FM0',187,v?142:161,14,tone)
 const row=v?163:192,height=v?50:60
 box(c,14,row,452,height,16,ink[w]+'df',tone+'8c')
 ;['Batería dron','Enlace','Satélites'].forEach((label,i)=>{
 let x=89+151*i;text(c,label,x,row+20,12,tone,700,'center');text(c,'—',x,row+height-10,17,'#fff',650,'center')
 if(i>0)box(c,x-76,row+9,1,height-18,0,tone+'44')
 })
 let dock=row+height+8,dh=h-dock-8
 box(c,24,dock,432,dh,dh/2,ink[w]+'ef',tone+'55')
 ;['Modelos','Telemetría','Menú','Canales','Ajustes'].forEach((label,i)=>{
 const x=75+i*82.5,fg=i===2?ink[w]:'#fff'
 if(i===2)box(c,x-41,dock+2,82,dh-4,17,gradient(c,x,dock,x,dock+dh,['#fff',tone,tone]))
 c.save();c.translate(x,dock+dh*.354);path(c,glyphs[i],fg,1.58);c.restore()
 text(c,label,x,dock+dh-7,11,fg,650,'center')
 })
}

function load(w){
 return loads[w]??=prepare("dragonfly/pilots"+w+".webp").then(source=>{
 let sheet=source
 if(!w){
 const mask=make(1254,1254),ctx=mask.getContext('2d');ctx.drawImage(sheet,0,0)
 const pixels=ctx.getImageData(0,0,1254,1254),a=pixels.data
 for(let j=3;j<a.length;j+=4)a[j]=Math.max(0,Math.min(255,(a[j]-171)*3.1))
 ctx.putImageData(pixels,0,0);sheet=mask
 }

 bands[w]=gear(sheet,w)
 for(let k=0;k<3;k++)sprites[3*w+k]=rig(sheet,3*w+k)
 }).catch(e=>{delete loads[w];throw e})
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
const runs=new WeakMap()
async function paint(canvas,id,mode='menu',animate=true){
 const previous=runs.get(canvas)
 const token={id,mode,elapsed:previous?.id===id&&previous.mode===mode?previous.elapsed:0}
 runs.set(canvas,token)
 const w=Math.floor(id/3)
 try{
 const [img]=await Promise.all([plates[id]||prepare("dragonfly/skies"+id+".webp"),load(w),logo.decode()])
 plates[id]=img
 const ctx=canvas.getContext('2d')
 const cycleMs=4800
 let last=null
 function frame(now){
 if(!canvas.isConnected||runs.get(canvas)!==token)return
 // Match the gallery clock. Cap long gaps when a tab resumes.
 if(last!==null)token.elapsed=(token.elapsed+Math.min(64,Math.max(0,now-last)))%cycleMs
 last=now
 // pilot() converts this fraction of one cycle to radians exactly once.
 const phase=token.elapsed/cycleMs
 if(mode==='menu')drawCard(canvas,id,phase)
 else if(mode==='tx'||mode==='v')home(canvas,id,phase,mode==='v')
 else {
 ctx.setTransform(2,0,0,2,0,0);ctx.imageSmoothingQuality='high'
 sky(ctx,id,480,320,true)
 place(ctx,id,phase,351,108,241,158)
 ctx.fillStyle=gradient(ctx,0,179,0,320,[ink[w]+'00',ink[w]+'de',ink[w]])
 ctx.fillRect(0,179,480,141)
 }
 canvas.dataset.ready=id
 if(animate&&(!reduce.matches||mode==="tx"||mode==="v"))requestAnimationFrame(frame)
 }
 frame(performance.now())
 }catch(e){if(runs.get(canvas)===token){canvas.dataset.error='1';console.error(e)}}
}
return {paint,names,worlds}
})()
