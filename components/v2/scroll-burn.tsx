"use client";
import { useEffect, useRef } from "react";

// A seeded noise field keeps the contours identical when scrolling backwards.
function noise(x:number,y:number,seed:number) {
  const hash=(i:number,j:number)=>{
    let h=Math.imul(i,374761393)+Math.imul(j,668265263)+seed;
    h=Math.imul(h^(h>>>13),1274126177);
    return ((h^(h>>>16))>>>0)/4294967296;
  };
  const smooth=(t:number)=>t*t*(3-2*t);
  const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j);
  return (1-v)*((1-u)*hash(i,j)+u*hash(i+1,j))+v*((1-u)*hash(i,j+1)+u*hash(i+1,j+1));
}

export default function ScrollBurn({seed=41,depth=.42}:{seed?:number;depth?:number}) {
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current!;
    const section=canvas.parentElement!;
    const ctx=canvas.getContext("2d");
    if(!ctx)return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0, visible=false, last=-1;
    let field=new Float32Array(0), pixels:ImageData;
    function prepare(w:number,h:number){
      canvas.width=w;canvas.height=h;
      pixels=ctx!.createImageData(w,h);
      field=new Float32Array(w*h);
      const size=Math.min(h*.76,w*.21);
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        let value=0,scale=size,weight=.54;
        for(let octave=0;octave<5;octave++){
          value+=(noise(x/scale,y/scale,seed+octave*511)-.5)*weight;
          weight*=.52;scale*=.5;
        }
        field[y*w+x]=(h-y)/h+value*.97;
      }
      last=-1;
    }
    const draw=()=>{
      frame=0;
      const r=section.getBoundingClientRect();
      const header=document.querySelector(".b2-header")?.getBoundingClientRect().bottom??0;
      const progress=Math.min(1,Math.max(0,(Math.max(0,header)-r.top)/(r.height*.91)));
      if(reduced.matches||!visible||progress<=0||r.bottom<=0||!r.width){
        canvas.style.visibility="hidden";return;
      }
      const w=Math.min(930,Math.round(r.width)),h=Math.max(1,Math.round(w*r.height*depth/r.width));
      if(canvas.width!==w||canvas.height!==h||!field.length)prepare(w,h);
      canvas.style.visibility="visible";
      const level=Math.round(progress*650);
      if(level===last)return;
      last=level;
      const threshold=level/650*1.45-.38;
      const data=pixels.data;
      for(let i=0;i<field.length;i++){
        const d=(threshold-field[i])*h, k=i*4;
        if(d < -8){data[k+3]=0;continue}
        const rim=Math.max(0,1-Math.abs(d)/7);
        const light=rim*rim;
        data[k]=10+60*light;data[k+1]=35+170*light;data[k+2]=52+186*light;
        data[k+3]=d<0?155*light:250;
      }
      ctx!.putImageData(pixels,0,0);
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw)};
    const scroll=()=>{if(visible&&!reduced.matches)schedule()};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()});
    observer.observe(section);
    const resize=new ResizeObserver(schedule);
    resize.observe(section);
    reduced.addEventListener("change",schedule);
    window.addEventListener("scroll",scroll,{passive:true});
    return()=>{cancelAnimationFrame(frame);observer.disconnect();resize.disconnect();
      reduced.removeEventListener("change",schedule);window.removeEventListener("scroll",scroll)};
  },[depth,seed]);
  return <canvas ref={ref} aria-hidden="true" className="scroll-burn" style={{
    position:"absolute",inset:"auto 0 0",width:"100%",height:depth*100+"%",
    pointerEvents:"none",zIndex:3,visibility:"hidden",maskImage:"linear-gradient(transparent,black 24%)"
  }}/>;
}
