import { NextRequest,NextResponse } from "next/server";
import { createHmac,timingSafeEqual } from "node:crypto";
import { getPrisma } from "@/lib/db/prisma";
import { consumeRateLimit } from "@/lib/security/rate-limit";
export const runtime="nodejs";
export async function POST(req:NextRequest){
 const reply=(data:object,status=200)=>NextResponse.json(data,{status,headers:{"Cache-Control":"no-store"}});
 if(req.headers.get("origin")&&req.headers.get("origin")!==req.nextUrl.origin)return reply({error:"Invalid origin"},403);
 if(!consumeRateLimit({key:"track:"+(req.headers.get("x-forwarded-for")?.split(",")[0]??"unknown"),limit:30,windowMs:60000}).allowed)return reply({error:"Try again later"},429);
 const raw=await req.text(); if(raw.length>1000)return reply({error:"Invalid request"},400);
 let v;try{v=JSON.parse(raw);}catch{return reply({error:"Invalid request"},400);}
 const secret=process.env.NEXTAUTH_SECRET;
 if(!secret||secret.length<32||!process.env.DATABASE_URL)return reply({error:"Tracking is not configured"},503);
 if(typeof v.reference!=="string"||!/^[a-zA-Z0-9_-]{1,100}$/.test(v.reference)||typeof v.token!=="string"||!/^[a-f0-9]{64}$/.test(v.token))return reply({error:"Invalid tracking credentials"},400);
 const expected=createHmac("sha256",secret).update("tracking:"+v.reference).digest();
 if(!timingSafeEqual(expected,Buffer.from(v.token,"hex")))return reply({error:"Invalid tracking credentials"},404);
 try{const q=await getPrisma().quoteRequest.findUnique({where:{publicId:v.reference},select:{status:true,createdAt:true,updatedAt:true,items:{select:{productName:true,quantity:true}}}});
 return q?reply(q):reply({error:"Invalid tracking credentials"},404);}catch{return reply({error:"Tracking temporarily unavailable"},503);}
}
