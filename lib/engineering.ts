import { productRecords } from "@/data/product-taxonomy";
import { getCompanyProductVisual, getV2ProductImage } from "@/components/v2/product-utils";
import { companyPartners } from "@/data/company-partners";
export const catalogueItems = [
 ...productRecords.map(p=>({id:p.slug,name:p.name,brand:"Category",family:p.family.name,description:p.description,notes:p.selectionNotes,href:"/products/"+p.slug,image:getV2ProductImage(p).src??"",docs:[] as {label:string;path:string}[]})),
 ...companyPartners.flatMap(b=>b.categories.flatMap(c=>c.products.map(p=>({id:b.slug+":"+p.slug,name:p.name,brand:b.name,family:c.name,description:p.description??c.description,notes:p.applications??[],href:"/companies/"+b.slug,image:getCompanyProductVisual(p).src??"",docs:p.catalogFiles??[]}))))
];
export function searchCatalogue(q:string) {
 const tokens=q.toLowerCase().trim().split(/\s+/).filter(Boolean);
 return catalogueItems.filter(p=>tokens.every(t=>[p.name,p.id,p.brand,p.family,p.description,...p.notes].join(" ").toLowerCase().includes(t))).sort((a,b)=>Number(b.name.toLowerCase()===q.toLowerCase())-Number(a.name.toLowerCase()===q.toLowerCase()));
}
export function recovery(feed:number,permeate:number) {
 if(!Number.isFinite(feed)||!Number.isFinite(permeate)||feed<=0||permeate<0||permeate>feed) return null;
 return {recovery:permeate/feed*100,concentrate:feed-permeate};
}
