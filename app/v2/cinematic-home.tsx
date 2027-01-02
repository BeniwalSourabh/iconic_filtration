"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import Image from "next/image";
import {motion,useScroll,useTransform,useReducedMotion} from "framer-motion";
import {productRecords} from "@/data/product-taxonomy";
import {getV2ProductImage,getV2ProductBrand} from "@/components/v2/product-utils";
import {companyPartners,getCompanyProductHref} from "@/data/company-partners";
import styles from "./cinematic.module.css";

const products=["ro-membranes","ro-housings","dosing-pumps","ro-controller-instruments","filter-cartridges","filter-media"].flatMap(slug=>productRecords.filter(p=>p.slug===slug));
export default function CinematicHome(){
 const root=useRef<HTMLDivElement>(null);
 const hero=useRef<HTMLElement>(null);
 const {scrollYProgress}=useScroll({target:hero,offset:["start start","end start"]});
 const y=useTransform(scrollYProgress,[0,1],[0,180]);
 const reduced=useReducedMotion();
 const [split,setSplit]=useState(50);
 const [open,setOpen]=useState(0);
 useEffect(()=>{const el=root.current;if(!el)return;const move=(e:PointerEvent)=>{el.style.setProperty("--mx",e.clientX+"px");el.style.setProperty("--my",e.clientY+"px");};window.addEventListener("pointermove",move);return()=>window.removeEventListener("pointermove",move)},[]);
 return <div ref={root} className={styles.site}>
 <div className={styles.cursor} aria-hidden="true"/>
 <section ref={hero} className={styles.hero}>
 <motion.div className={styles.backdrop} style={{y:reduced?0:y}}/>
 <div className={styles.heroText}><span className={styles.eyebrow}>ICONIC FILTRATION AND ENGINEERS LLP</span><h1>Engineering<br/>the <em>invisible.</em></h1><p>Precision filtration components. Engineered for demanding water treatment applications.</p><div className={styles.actions}><Link href="/products">Explore products ↗</Link><Link href="/request-quote">Request a quote</Link></div></div>
 <motion.div className={styles.machine} initial={false} animate={reduced?{}:{y:[0,-12,0]}} transition={{duration:5,repeat:Infinity,ease:"easeInOut"}}>{products[0]&&<Image src={getV2ProductImage(products[0]).src} alt={products[0].name} width={800} height={480} priority style={{objectFit:"contain",width:"100%",height:"auto"}}/>}<span>01 / MEMBRANE TECHNOLOGY</span></motion.div>
 <a className={styles.scroll} href="#technology">SCROLL TO DISCOVER ↓</a>
 </section>
 <section id="technology" className={styles.section}><span className={styles.eyebrow}>01 / THE SCIENCE</span><h2>Precision at every layer.</h2><div className={styles.lab}><div className={styles.layers} aria-hidden="true">{Array.from({length:6},(_,i)=><div key={i} style={{transform:"translateX("+((i-2.5)*open*.45)+"px) rotate(-12deg)",background:i%2?"repeating-linear-gradient(90deg,#91b7c7 0 2px,#183d4d 3px 5px)":"linear-gradient(110deg,#233f51,#d7e9f0,#527d91)"}}/>)}</div><div><h3>Explore the membrane</h3><p>Separate the illustrative layers to explore the construction of a filtration element.</p><label>Layer separation <input type="range" min="0" max="100" value={open} onChange={e=>setOpen(+e.target.value)}/></label><small>Conceptual model, not a manufacturer CAD drawing.</small></div></div></section>
 <section className={styles.section}><span className={styles.eyebrow}>02 / PRODUCT SYSTEMS</span><h2>Built for performance.</h2><div className={styles.grid}>{products.map(p=>{const img=getV2ProductImage(p);return <motion.article key={p.slug} className={styles.card} whileHover={reduced?{}:{y:-8,rotateX:3}}><div className={styles.media}><Image src={img.src} alt={img.alt} fill sizes="(max-width:700px) 90vw, 350px"/></div><small>{getV2ProductBrand(p)}</small><h3>{p.name}</h3><p>{p.applicationHint}</p><Link href={"/products/"+p.slug}>Explore product ↗</Link></motion.article>})}</div></section>
 <section className={styles.section}><span className={styles.eyebrow}>03 / TRANSFORMATION</span><h2>See the difference.</h2><div className={styles.compare}><div className={styles.dirty} style={{clipPath:"inset(0 "+(100-split)+"% 0 0)"}}/><div className={styles.dividing} style={{left:split+"%"}}/><span>BEFORE</span><span>AFTER</span></div><label>Compare visual clarity <input type="range" min="0" max="100" value={split} onChange={e=>setSplit(+e.target.value)}/></label><small>Illustrative visualization only; clarity does not establish water safety.</small></section>
 <section className={styles.section}><span className={styles.eyebrow}>04 / ENGINEERING SUPPORT</span><h2>Specify your next system.</h2><form className={styles.form} action="/products"><label>Product family<select name="category">{products.map(p=><option key={p.slug} value={p.slug}>{p.name}</option>)}</select></label><button type="submit">Find products ↗</button></form><div className={styles.actions}><Link href="/downloads">Technical resources</Link><Link href="/request-quote">Talk to our team ↗</Link></div></section>
 <section className={styles.section}><span className={styles.eyebrow}>05 / PARTNER BRANDS</span><div className={styles.partners}>{companyPartners.map(p=><Link key={p.slug} href={getCompanyProductHref(p)}><Image src={p.logoPath} alt={p.logoAlt} width={140} height={70} style={{objectFit:"contain"}}/></Link>)}</div></section>
 </div>
}
