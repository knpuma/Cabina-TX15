// Website preview only. Never opens a device or imports flight logs.
const FlightPreview=(()=>{
 const assets=new Map()
 const colors=['#351027','#06182d','#03232b','#1b0b32','#2c1606']
 const highlights=['#ffafcb','#90ceff','#79f9d2','#d5a5ff','#ffbf72']
 const start=performance.now()
 const pad=x=>String(x).padStart(2,'0')
 function sample(){
   const s=Math.floor((performance.now()-start)/1000)%230,t=58+s
   return {time:pad(Math.floor(t/60))+':'+pad(t%60),tx:'7,9 V',rssi:-62+Math.round(4*Math.sin(s*.42)),
     volts:(16.22-.007*s+.054*Math.sin(s*.9)).toFixed(2).replace('.',',')+' V',
     quality:(98+Math.round(2*Math.cos(s*.46)))+' %',sats:16+Math.round(Math.sin(s*.2))+' sat'}
 }
 function label(c,v,x,y,size,color='#fff',align='left'){
   c.fillStyle=color;c.textAlign=align;c.font='bold '+size+'px Inter, sans-serif';c.fillText(v,x,y)
 }
 function bar(c,w,bg,d){
   c.fillStyle=bg;c.fillRect(0,0,w,30)
   c.fillStyle='#73efaf'
   for(let i=0;i<4;i++)c.fillRect(14+i*4,22-4-i*3,2.7,4+i*3)
   label(c,'ELRS  '+d.rssi+' dBm',36,21,14)
   label(c,new Date().toTimeString().slice(0,5),w-155,20,12,'#eee','center')
   label(c,'TX  '+d.tx,w-49,21,14,'#fff','right')
   c.fillStyle='#75efae';c.fillRect(w-36,11,14,8);c.fillRect(w-14,13,2,4)
   c.lineWidth=1.6;c.strokeStyle='#fff';c.beginPath();c.roundRect(w-39,8,22,14,3);c.stroke()
 }
 function readings(c,w,y,h,bg,tone,d){
   c.beginPath();c.roundRect(12,y,w-24,h,16);c.fillStyle=bg;c.fill();c.strokeStyle=tone+'9a';c.lineWidth=1;c.stroke()
   const width=(w-24)/3
   ;['Batería dron','Enlace','Satélites'].forEach((key,i)=>{
     let x=12+width*(i+.5)
     if(i){c.fillStyle=tone+'59';c.fillRect(x-width/2,y+9,1,h-18)}
     label(c,key,x,y+h*.37,13,tone,'center')
     label(c,[d.volts,d.quality,d.sats][i],x,y+h*.82,19,i===1||(!i&&parseFloat(d.volts.replace(',','.'))>=15.2)?'#79f4aa':i?'#fff':'#ffce60','center')
   })
 }
 function mount(node){
   const model=node.dataset.flight,v=model==='v15'||model==='t16',wide=['mk3','max'].includes(model)
   const w=wide?534:480,h=v?272:320
   const canvas=document.createElement('canvas')
   canvas.width=w*2;canvas.height=h*2;canvas.style.cssText='display:block;width:100%;height:auto'
   canvas.setAttribute('role','img')
   node.replaceChildren(canvas)
   const c=canvas.getContext('2d')
   const render=()=>{
     const k=+(node.dataset.theme??(wide?(model==='max'?4:1):0))
     const url=v?'v15-r17.png':wide?(model==='max'?'mk3-hangar.png':'mk3-glaciar.png'):'cv'+k+'.png'
     if(!assets.has(url)){const image=new Image();image.src=url;assets.set(url,image)}
     const img=assets.get(url)
     if(!img.complete){img.addEventListener('load',render,{once:true});return}
     if(!img.naturalWidth)return
     const d=sample(),bg=colors[k],tone=highlights[k]
     c.setTransform(2,0,0,2,0,0)
     c.drawImage(img,0,0,v?480:img.width,v?272:img.height,0,0,w,h)
     bar(c,w,bg,d)
     c.beginPath();c.roundRect(8,v?97:116,wide?226:216,v?55:63,12);c.fillStyle=bg;c.fill()
     label(c,d.time,17,v?141:165,v?43:48)
     label(c,'FM0',173,v?134:157,15,tone)
     readings(c,w,v?161:191,v?53:62,bg,tone,d)
     canvas.setAttribute('aria-label','Simulación de vuelo. ELRS '+d.rssi+' dBm, emisora '+d.tx+', dron '+d.volts+', enlace '+d.quality+', '+d.sats)
   }
   render()
   new MutationObserver(render).observe(node,{attributes:true,attributeFilter:['data-theme']})
   return render
 }
 const refresh=Array.from(document.querySelectorAll('[data-flight]'),mount)
 setInterval(()=>{if(!document.hidden)refresh.forEach(draw=>draw())},1000)
 return {sample,bar,readings}
})()
