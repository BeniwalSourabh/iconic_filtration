"use client";
import {useRef,useState,useEffect} from "react";
import Image from "next/image";
import type {ProductVisual} from "./product-utils";
import {verifiedModels} from "@/data/verified-models";

export function VerifiedViewer({id,photo}:{id:string;photo:ProductVisual}){
 const model=verifiedModels[id],host=useRef<HTMLDivElement>(null);
 const [mode,setMode]=useState<"photo"|"model"|"illustration">("photo"),[zoom,setZoom]=useState(false),[failed,setFailed]=useState(false);
 useEffect(()=>{
 if(mode!=="model"||!model||!host.current)return;
 let stopped=false,dispose:(()=>void)|undefined;
 import("./verified-webgl").then(async m=>{if(stopped||!host.current)return;const clean=await m.mountVerified(host.current,model.url);if(stopped)clean();else dispose=clean;}).catch(()=>{if(!stopped)setFailed(true)});
 return()=>{stopped=true;dispose?.()};
 },[mode,model]);
 return <div className="verified-viewer"><div className="eng-tabs"><button aria-pressed={mode==="photo"} onClick={()=>setMode("photo")}>Photo</button>{model&&<button aria-pressed={mode==="model"} onClick={()=>{setFailed(false);setMode("model")}}>Verified 3D</button>}{photo.src&&mode==="photo"&&<button aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?"Reset zoom":"Zoom"}</button>}</div>
 {<div className="verified-stage">{mode==="model"&&!failed?<div ref={host} className="verified-canvas" aria-label="Verified model viewer"/>:photo.src?<Image src={photo.src} alt={photo.alt} fill sizes="(max-width:900px) 100vw, 560px" style={{objectFit:"contain",transform:zoom?"scale(1.5)":"none"}}/>:<p>Exact product photograph pending confirmation.</p>}</div>}
 <p className="verified-caption">{failed?"3D rendering unavailable. Showing the photograph. ":null}{mode==="illustration"?"Generic 3D demonstration":mode==="model"&&model?model.model+" · "+model.source:photo.caption}{!model?" · Model-specific 3D asset not supplied.":""}</p></div>
}
