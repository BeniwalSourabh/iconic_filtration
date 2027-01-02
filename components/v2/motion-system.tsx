"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
export function MotionSystem(){
 const path=usePathname();
 useEffect(()=>{
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const root=document.querySelector(".b2-root");if(!root)return;
  const els=Array.from(root.querySelectorAll<HTMLElement>(".b2-section-head,.industrial-category,.b2-product,.b2-industry,.b2-resource,.eng-product,.industrial-finder-grid,.cinematic-section-heading,.industrial-cta-grid"));
  let own:IntersectionObserver|undefined;
  if("IntersectionObserver" in window){own=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("motion-visible");own?.unobserve(e.target)}}),{threshold:.08});els.forEach((el,i)=>{el.classList.add("motion-reveal");el.style.setProperty("--motion-delay",((i%4)*65)+"ms");own?.observe(el);});}
  const controls:HTMLElement[]=[];
  root.querySelectorAll<HTMLElement>(".b2-carousel").forEach(track=>{
   const nav=document.createElement("div");nav.className="exp-carousel-controls";nav.setAttribute("role","group");nav.setAttribute("aria-label","Browse products");
   for(const [direction,label,char] of [[-1,"Previous products","←"],[1,"Next products","→"]] as const){const button=document.createElement("button");button.type="button";button.setAttribute("aria-label",label);button.textContent=char;button.onclick=()=>track.scrollBy({left:direction*Math.min(track.clientWidth*.8,640),behavior:"smooth"});nav.append(button)}
   track.before(nav);controls.push(nav);
  });
  let previous:HTMLElement|null=null;
  const fine=matchMedia("(pointer:fine)").matches;
  const reset=(node:HTMLElement|null)=>{node?.style.setProperty("--tilt-x","0deg");node?.style.setProperty("--tilt-y","0deg");node?.style.setProperty("--spot-x","50%");node?.style.setProperty("--spot-y","50%")};
  const move=(event:Event)=>{if(!fine)return;const e=event as PointerEvent;const card=(e.target as Element)?.closest<HTMLElement>(".industrial-category,.b2-product,.b2-logo-tile,.b2-industry");if(previous!==card)reset(previous);previous=card;if(!card)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty("--tilt-x",((.5-y)*7)+"deg");card.style.setProperty("--tilt-y",((x-.5)*9)+"deg");card.style.setProperty("--spot-x",(x*100)+"%");card.style.setProperty("--spot-y",(y*100)+"%")};
  const leave=()=>{reset(previous);previous=null};
  root.addEventListener("pointermove",move);root.addEventListener("pointerleave",leave);
  return()=>{controls.forEach(x=>x.remove());own?.disconnect();els.forEach(el=>el.classList.remove("motion-reveal","motion-visible"));root.removeEventListener("pointermove",move);root.removeEventListener("pointerleave",leave);leave();};
 },[path]);
 return null;
}
