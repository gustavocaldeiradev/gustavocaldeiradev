"use strict";
(()=>{
 const button=document.getElementById("run"),singleCanvas=document.getElementById("fractal-single"),dualCanvas=document.getElementById("fractal-dual");
 if(!button||!singleCanvas||!dualCanvas)return;
 const single=singleCanvas.getContext("2d"),dual=dualCanvas.getContext("2d");
 if(!single||!dual){button.disabled=true;return;}
 const en=document.documentElement.lang==="en",text=(pt,eng)=>en?eng:pt;
 const get=id=>document.getElementById(id);
 const cols=12,rows=8,total=cols*rows,w=singleCanvas.width,h=singleCanvas.height,tw=w/cols,th=h/rows,step=80;
 let token=0,frame=0;
 const colors=["#59dbf0","#ffb75a"],tints=["rgba(89,219,240,.12)","rgba(255,183,90,.16)"];
 const cache=new Map();
 function reset(ctx){
  ctx.fillStyle="#091624";ctx.fillRect(0,0,w,h);
  ctx.strokeStyle="#263d50";ctx.lineWidth=1;
  for(let n=0;n<total;n++)ctx.strokeRect(n%cols*tw+.5,Math.floor(n/cols)*th+.5,tw-1,th-1);
 }
 function tile(n){
  if(cache.has(n))return cache.get(n);
  const x0=n%cols*tw,y0=Math.floor(n/cols)*th,img=single.createImageData(tw,th),d=img.data;
  for(let j=0,k=0;j<th;j++)for(let i=0;i<tw;i++){
   const a=-.6+(i+x0-w/2)*3.05/w,b=(j+y0-h/2)*3.05/w;
   let x=0,y=0,t=0;
   while(x*x+y*y<4&&t<145){const z=x*x-y*y+a;y=2*x*y+b;x=z;t++;}
   const v=t===145?0:.45+.55*Math.sin(Math.log(t)*5.5+t*.078)**2;
   d[k++]=5+100*v**5;d[k++]=13+200*v*v;d[k++]=26+210*v;d[k++]=255;
  }
  cache.set(n,img);return img;
 }
 function draw(ctx,n,pc){
  const x=n%cols*tw,y=Math.floor(n/cols)*th;
  ctx.putImageData(tile(n),x,y);
  ctx.fillStyle=tints[pc];ctx.fillRect(x,y,tw,th);
  ctx.strokeStyle=colors[pc];ctx.lineWidth=3;ctx.strokeRect(x+1.5,y+1.5,tw-3,th-3);
 }
 function update(prefix,count,ticks,a,b){
  get(prefix+"-bar").value=count;
  get(prefix+"-count").textContent=count+" / "+total;
  get(prefix+"-time").textContent=(ticks*step/1000).toFixed(2)+" s";
  get(prefix+"-a").textContent=a;
  if(prefix==="dual")get("dual-b").textContent=b;
  const state=get(prefix+"-state");
  state.textContent=count===total?text("Concluído","Complete"):text("A calcular…","Computing…");
  state.closest(".race-panel").classList.toggle("done",count===total);
 }
 reset(single);reset(dual);
 button.addEventListener("click",()=>{
  const run=++token;cancelAnimationFrame(frame);
  reset(single);reset(dual);
  get("race-result").textContent="";
  button.textContent=text("Reiniciar comparação","Restart comparison")+" →";
  let tick=0,a=0,b=0,start=null;
  update("single",0,0,0,0);update("dual",0,0,0,0);
  function animate(now){
   if(run!==token)return;
   if(start===null)start=now;
   // Exactly one tile per virtual PC per simulated tick. Avoid skipping the animation after tab suspension.
   if(now-start>=step){
    tick++;
    draw(single,tick-1,0);
    if(tick<=total/2){
     for(let q=(tick-1)*2;q<tick*2;q++){
      const pc=(q%cols+Math.floor(q/cols))%2;
      draw(dual,q,pc);if(pc===0)a++;else b++;
     }
     update("dual",tick*2,tick,a,b);
    }
    update("single",tick,tick,tick,0);
    start=now;
    if(tick===total/2)get("race-result").textContent=text("O cluster terminou. O PC individual ainda está a calcular.","The cluster has finished. The single PC is still computing.");
    if(tick===total){
     get("race-result").textContent=text("Resultado simulado: 2× mais rápido com dois PCs (48 blocos por PC).","Simulated result: 2× faster with two PCs (48 tiles each).");
     return;
    }
   }
   frame=requestAnimationFrame(animate);
  }
  frame=requestAnimationFrame(animate);
 });
})();