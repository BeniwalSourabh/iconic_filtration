"use client";
import ScrollBurn from "./scroll-burn";
import Link from "next/link";
import {useState,useRef,useEffect} from "react";
import {companyPartners} from "@/data/company-partners";

const layers=[
 ["Feed spacer","Maintains the feed channel between adjacent membrane leaves."],
 ["Active layer","The selective surface separates dissolved salts from water under pressure."],
 ["Support layer","A porous backing supports the thin selective surface."],
 ["Permeate carrier","Inside each leaf, this sheet directs filtered water towards the centre."],
 ["Collection tube","Permeate enters the perforated tube and flows out of the element."],
 ["Outer wrap","The outer covering holds the spiral assembly together."],
 ["End caps and seals","End hardware supports the element. Seals help direct flow through it."]
];
const brands=["dax","hydranautics","seko","nextgen","fenton","chemsel"].map(s=>companyPartners.find(c=>c.slug===s)!);
const picks=["4-inch-end-entry-membrane-housings","cpa-ld-membranes","kosmo-mm2","nget-electromagnetic-flow-meter","uf-8585-ultrafiltration-membrane"];
const specs=[["RO membrane",53,34,"ro-membranes"],["Pressure housing",64,49,"ro-housings"],["Dosing pump",41,51,"dosing-pumps"],["Flow meter",74,31,"ro-controller-instruments"],["FRP vessel",28,48,"frp-vessels"],["Accessories",91,60,"wastewater-accessories"]] as const;
export default function Ocean(){
 const [active,setActive]=useState(0),[split,setSplit]=useState(50),[focus,setFocus]=useState(0);
 const [lines,setLines]=useState(specs.map((_,i)=>({qty:i<2?1:0,model:""})));
 const rail=useRef<HTMLDivElement>(null),story=useRef<HTMLElement>(null);
 const drag=useRef<[number,number]|null>(null);
 const update=(i:number,v:{qty?:number;model?:string})=>setLines(old=>old.map((x,j)=>i===j?{...x,...v}:x));
 const summary=lines.flatMap((l,i)=>l.qty?[l.qty+" × "+specs[i][0]+(l.model?" · "+l.model:"")]:[]).join("\n");
 useEffect(()=>{
 const el=story.current!;
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const scroll=()=>{const r=el.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0){
 const t=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));
 el.style.setProperty("--open",String(Math.sin(t*Math.PI)));
 setActive(Math.min(6,Math.max(0,Math.floor((t-.19)*11))));
 }};
 window.addEventListener("scroll",scroll,{passive:true});return()=>window.removeEventListener("scroll",scroll)
 },[]);
 return <div className="ocean">
 <style>{`
 .ocean .intro,.ocean .explore,.ocean .oh em,.ocean .ol aside,.ocean .ol>div:not(.fabric),.ocean .os>div:first-child,.ocean .op>div:first-child{position:relative;z-index:4}
 .ocean .oh .explore,.ocean .oh em{position:absolute}
 .ocean .os .scroll-burn,.ocean .op .scroll-burn,.ocean .ol .scroll-burn{opacity:.58}
 .ocean .os:has(.orail:hover) .scroll-burn,.ocean .op:has(.fluid:hover) .scroll-burn,.ocean .ol:has(.fabric:hover) .scroll-burn{opacity:.12}
 .ocean section:focus-within .scroll-burn{opacity:.2}
 @media(prefers-reduced-motion:reduce){.scroll-burn{display:none}}
 `}</style>
 <section className="oh" onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--drift",((e.clientX-r.left)/r.width-.5)*24+"px")}}>
 <div className="sea-art" role="img" aria-label="Illustration of a cutaway spiral-wound membrane and flowing water"/><div className="spray"/>
 <div className="intro"><small>Water　│　Process　│　Filtration</small><h1>Engineering<br/>the invisible.</h1>
 <p>Water filtration components and technical selection support for industrial and commercial systems.</p>
 <div className="oas"><Link href="/products">Explore Products　↗</Link><a href="/request-quote">Request a Quote　→</a></div></div>
 <a className="explore" href="#membrane">Scroll to explore　↓</a><em>Illustrative cutaway</em><ScrollBurn seed={41} depth={0.49}/></section>
 <section id="membrane" ref={story} className="ol">
 <aside>{["Membrane","Products","Process","Build"].map((x,i)=><a key={x} href={"#"+x.toLowerCase()}>0{i+1}<br/>{x}</a>)}</aside>
 <div><small>Membrane technology</small><h2>Every layer<br/>matters.</h2><strong>{layers[active][0]}</strong><p aria-live="polite">{layers[active][1]}</p>
 <div className="steps">{layers.map(([title],i)=><button key={title} aria-label={title} aria-pressed={active===i} onClick={()=>setActive(i)}>{i+1}</button>)}</div></div>
 <div className={"fabric "+(active>3?"roll":"")} role="group" aria-label="Illustrative construction">
 {layers.map(([label],i)=>(active>3?i>3:i<4)&&<button key={label} style={{top:(active>3?17+(i-4)*26:12+i*21)+"%",right:(i%2?5:14)+"%"}} aria-pressed={active===i} onClick={()=>setActive(i)}>{label}</button>)}</div><ScrollBurn seed={714} depth={0.36}/></section>
 <section id="products" className="os"><div><small>Our product range</small><h2>Complete<br/>Filtration<br/>Portfolio</h2><Link href="/products">View catalogue ↗</Link><div className="steps">{[-1,1].map(d=><button key={d} aria-label={d<0?"Previous":"Next"} onClick={()=>rail.current?.scrollBy({left:d*rail.current.clientWidth*.65,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}>{d<0?"←":"→"}</button>)}</div></div>
 <div ref={rail} className="orail" onPointerDown={e=>{if(e.pointerType==="mouse"&&!(e.target as Element).closest("a"))drag.current=[e.clientX,e.currentTarget.scrollLeft]}} onPointerMove={e=>{if(drag.current&&e.buttons){e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.scrollLeft=drag.current[1]+drag.current[0]-e.clientX}}} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
 {brands.map((b,i)=>{const p=b.categories.flatMap(c=>c.products).find(x=>x.slug===picks[i]);const name=p?.name??b.name;return <article key={b.slug} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--turn",((e.clientX-r.left)/r.width-.5)*14+"deg")}} onPointerLeave={e=>e.currentTarget.style.removeProperty("--turn")}>
 <a href={"/companies/"+b.slug}><img draggable={false} src={b.logoPath} alt={b.logoAlt}/></a>
 {p?.imagePath?<img loading="lazy" draggable={false} src={p.imagePath} alt={p.imageAlt??name}/>:<p>{b.summary.split(" including")[0]}</p>}
 <h3>{name}</h3><div><a href={p?.productSlug?"/products/"+p.productSlug:"/companies/"+b.slug}>Details ↗</a><a href={"/request-quote?product="+encodeURIComponent(name)}>Quote →</a></div></article>})}</div><ScrollBurn seed={1387} depth={0.29}/></section>
 <section className="op" id="process"><div><small>The filtration process</small><h2>From contaminated to clarified</h2><p>Move the slider to compare the two sides. Illustration only. Actual results depend on water quality and system design.</p></div>
 <div className="glassTank"><div className="fluid"><div style={{clipPath:"inset(0 "+(100-split)+"% 0 0)"}}/><b style={{left:split+"%"}}>‹ ›</b><span>Before</span><span>After</span><input type="range" aria-label="Untreated water proportion" value={split} onChange={e=>setSplit(+e.target.value)}/></div></div><ScrollBurn seed={2060} depth={0.36}/></section>
 <section id="build" className="ob"><div><small>Build your system</small><h2>Design your filtration solution</h2><p>Choose components and quantities for a quotation. Compatibility requires technical review.</p><div className="oas"><a href="#parts">Start Building　→</a></div></div>
 <div className="skid">{specs.map(([label,x,y],i)=><button key={label} title={label} aria-label={label} aria-pressed={focus===i} style={{left:x+"%",top:y+"%"}} onClick={()=>{setFocus(i);update(i,{qty:lines[i].qty||1})}}>{i+1}</button>)}</div>
 <div id="parts">{specs.map(([name],i)=><div key={name}><label><input type="checkbox" checked={!!lines[i].qty} onChange={()=>{setFocus(i);update(i,{qty:lines[i].qty?0:1})}}/>{name}</label><input aria-label={name+" quantity"} type="number" min="0" max="9999" value={lines[i].qty} onFocus={()=>setFocus(i)} onChange={e=>update(i,{qty:Math.max(0,Math.min(9999,Math.floor(+e.target.value)))})}/>{focus===i&&<input aria-label={name+" preference"} maxLength={65} placeholder={"Preferred model · optional"} value={lines[i].model} onChange={e=>update(i,{model:e.target.value})}/>}</div>)}
 {summary&&<details><summary>Review configuration</summary><pre>{summary}</pre></details>}
 {summary?<a href={"/request-quote?product=System%20components&configuration="+encodeURIComponent(summary)}>Request a Quote　→</a>:<p>Select at least one component</p>}</div></section>
 <div className="logos">{brands.map(b=><a key={b.slug} href={"/companies/"+b.slug}><img alt={b.logoAlt} src={b.logoPath}/></a>)}</div>
 <div className="tiles">{[["/downloads","Technical downloads","Datasheets and manufacturer guides"],["/downloads/iconic-filtration-company-catalog.pdf","Product catalogue","Open our company catalogue"],["/request-quote","Get a quote","Discuss your technical requirements"]].map(([url,t,d])=><a key={url} href={url}><strong>{t}　↗</strong><br/>{d}</a>)}</div></div>
}
