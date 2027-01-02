"use client";
import {useEffect,useId,useRef} from "react";
import {usePathname} from "next/navigation";

export function LiquidTabs(){
 const path=usePathname();
 const id="water"+useId().replace(/[^a-zA-Z0-9]/g,"");
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const layer=ref.current!, host=layer.parentElement!;
  const tabs=Array.from(host.querySelectorAll<HTMLElement>("[data-liquid]"));
  let over:HTMLElement|null=null, focus:HTMLElement|null=null;
  const tab=(target:EventTarget|null)=>target instanceof Element?target.closest<HTMLElement>("[data-liquid]"):null;
  const current=tabs.find(t=>path===t.dataset.liquid||path.startsWith(t.dataset.liquid+"/"));
  function paint(){
    const selected=over||focus||tabs.find(t=>t.getAttribute("aria-expanded")==="true")||current;
    layer.style.opacity=selected?"1":"0";
    if(!selected)return;
    const box=selected.getBoundingClientRect(),base=layer.getBoundingClientRect();
    if(!box.width)return;
    layer.style.setProperty("--lx",box.left-base.left+"px");
    layer.style.setProperty("--ly",box.top-base.top+"px");
    layer.style.setProperty("--lw",box.width+"px");
    layer.style.setProperty("--lh",box.height+"px");
  }
  function point(e:PointerEvent){if(e.pointerType!=="touch"){over=tab(e.target);paint()}}
  function leave(){over=null;paint()}
  function enter(e:FocusEvent){focus=tab(e.target);over=null;paint()}
  function exit(e:FocusEvent){focus=tab(e.relatedTarget);paint()}
  const resize=new ResizeObserver(paint);
  tabs.forEach(t=>resize.observe(t));resize.observe(host);
  const state=new MutationObserver(paint);
  state.observe(host,{subtree:true,attributes:true,attributeFilter:["aria-expanded"]});
  host.addEventListener("pointerover",point);host.addEventListener("pointerleave",leave);
  host.addEventListener("focusin",enter);host.addEventListener("focusout",exit);
  paint();
  return()=>{resize.disconnect();state.disconnect();host.removeEventListener("pointerover",point);host.removeEventListener("pointerleave",leave);host.removeEventListener("focusin",enter);host.removeEventListener("focusout",exit)};
 },[path]);
 return <>
 <svg aria-hidden="true" width="0" height="0" style={{position:"absolute",pointerEvents:"none"}}><defs>
 <filter id={id} x="-12%" y="-45%" width="124%" height="190%" colorInterpolationFilters="sRGB">
 <feGaussianBlur stdDeviation="5.2" result="soft"/>
 <feColorMatrix in="soft" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 21 -9"/>
 </filter></defs></svg>
 <div className="liquid-light" ref={ref} aria-hidden="true"><div style={{filter:"url(#"+id+")"}}><i/><i/><i/><i/></div></div>
 <style>{`
 .b2-root .b2-header .b2-menu.industrial-nav{align-self:center;padding:5px;gap:1px;background:linear-gradient(165deg,#214052b0,#071925e6);border:1px solid #93d4ee55;border-radius:50px;box-shadow:inset 0 1px 1px #fff2,0 9px 32px #0003;isolation:isolate}
 .b2-root .b2-header .industrial-nav [data-liquid],.b2-root .b2-header .b2-mobile-panel [data-liquid]{background:transparent!important;position:relative;z-index:1;color:#f1fcff!important;border-radius:40px;display:flex;justify-content:center;align-items:center;min-height:40px;height:40px;line-height:1.15;text-shadow:0 1px 3px #001f2d85}
 .b2-root .b2-header .industrial-nav [data-liquid="/"]{width:40px;padding:0}
 .b2-root .industrial-nav .industrial-mega-menu{top:calc(100% + 10px);border-radius:19px;z-index:5;border-color:#85e9ff52}
 .b2-root .industrial-nav .industrial-mega-grid>a{border-radius:12px}
 .b2-root .b2-header .b2-mobile-panel{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;padding:10px;border-radius:24px;isolation:isolate;max-height:76vh;overflow:auto}
 .b2-root .b2-header .b2-mobile-panel>a:last-child{grid-column:1/-1;border-radius:22px;text-align:center;background:#6defff;color:#082234}
 .liquid-light{position:absolute;inset:0;pointer-events:none;opacity:0;filter:drop-shadow(0 0 7px #00deff55);transition:opacity .22s}
 .liquid-light>div{position:absolute;inset:0}
 .liquid-light i{position:absolute;left:0;top:0;width:var(--lw,0px);height:var(--lh,0px);border-radius:80px;background:linear-gradient(180deg,#199aaa,#086783 38%,#075169 90%,#2ccce0);transform:translate3d(var(--lx,0px),var(--ly,0px),0);transition:transform .37s cubic-bezier(.2,.72,.25,1),width .37s ease}
 .liquid-light i:nth-child(n+2){width:calc(var(--lw,0px)*.59);margin-left:calc(var(--lw,0px)*.205);transition-duration:.46s;transition-property:transform,width,margin-left}
 .liquid-light i:nth-child(3){transition-duration:.56s;top:3px;height:calc(var(--lh,0px)*.84)}
 .liquid-light i:nth-child(4){transition-duration:.68s;top:7px;height:calc(var(--lh,0px)*.65)}
 @media(prefers-reduced-motion:reduce){.liquid-light,.liquid-light i{transition:none!important}}
 `}</style>
 </>
}
