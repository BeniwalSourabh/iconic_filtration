import { NextRequest,NextResponse } from "next/server";
import { createHmac } from "node:crypto";
import { z } from "zod";
import { getPrisma } from "@/lib/db/prisma";
import { catalogueItems } from "@/lib/engineering";
import { consumeRateLimit } from "@/lib/security/rate-limit";
import { parsePhoneNumberFromString } from "libphonenumber-js";
export const runtime="nodejs";
const schema=z.object({name:z.string().trim().min(2).max(120),company:z.string().trim().min(2).max(160),email:z.string().email().max(160),phone:z.string().min(7).max(30),country:z.string().trim().min(2).max(100),message:z.string().trim().max(1500),consent:z.literal(true),items:z.array(z.object({id:z.string().max(200),quantity:z.number().int().min(1).max(100000)})).min(1).max(30)});
export async function POST(req:NextRequest){
 const origin=req.headers.get("origin"); if(origin && origin!==req.nextUrl.origin) return NextResponse.json({error:"Invalid origin"},{status:403});
 if(!req.headers.get("content-type")?.includes("application/json"))return NextResponse.json({error:"JSON required"},{status:415});
 const rate=consumeRateLimit({key:"basket:"+ (req.headers.get("x-forwarded-for")?.split(",")[0]??"unknown"),limit:8,windowMs:3600000});
 if(!rate.allowed)return NextResponse.json({error:"Please try again later"},{status:429});
 const raw=await req.text();if(raw.length>20000)return NextResponse.json({error:"Request too large"},{status:413});
 let data;try{data=schema.safeParse(JSON.parse(raw));}catch{return NextResponse.json({error:"Invalid request"},{status:400});}
 if(!data.success)return NextResponse.json({error:"Check all required fields and quantities"},{status:400});
 const v=data.data, phone=parsePhoneNumberFromString(v.phone);
 if(!phone?.isValid()||new Set(v.items.map(i=>i.id)).size!==v.items.length||v.items.some(i=>!catalogueItems.some(p=>p.id===i.id)))return NextResponse.json({error:"Use an international phone number and valid catalogue products"},{status:400});
 const secret=process.env.NEXTAUTH_SECRET;if(!secret||secret.length<32||!process.env.DATABASE_URL)return NextResponse.json({error:"Quotation storage is not configured. Contact the sales team directly."},{status:503});
 try{
 const q=await getPrisma().quoteRequest.create({data:{name:v.name,company:v.company,email:v.email.toLowerCase(),phone:phone.number,country:v.country,message:v.message,consentAccepted:true,items:{create:v.items.map(i=>({productName:catalogueItems.find(p=>p.id===i.id)!.name,quantity:i.quantity,notes:"Catalogue ID: "+i.id}))}}});
 const token=createHmac("sha256",secret).update("tracking:"+q.publicId).digest("hex");
 return NextResponse.json({reference:q.publicId,token},{status:201,headers:{"Cache-Control":"no-store"}});
 }catch{return NextResponse.json({error:"Unable to save enquiry. Contact the sales team."},{status:503});}
}
