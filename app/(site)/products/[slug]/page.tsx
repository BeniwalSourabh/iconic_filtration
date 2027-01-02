import Product from "@/app/v2/products/[slug]/page";
import {productTaxonomy,productRecords,getProductBySlug,getProductFamilyBySlug} from "@/data/product-taxonomy";
import {ConceptBPageHero} from "@/components/v2/concept-b-shell";
import {productSchema} from "@/lib/seo/schema";
import {JsonLd} from "@/components/seo/json-ld";
import Link from "next/link";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return [...productTaxonomy,...productRecords].map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props){
 const {slug}=await params,p=getProductBySlug(slug)??getProductFamilyBySlug(slug);
 return p?{title:p.name,description:p.description,alternates:{canonical:"/products/"+slug}}:{}
}
export default async function Detail({params}:Props){
 const {slug}=await params;
 const family=getProductFamilyBySlug(slug);
 if(!family){const p=getProductBySlug(slug);return <>{p&&<JsonLd data={[productSchema(p)]}/>}<Product params={params}/></>}
 return <><ConceptBPageHero eyebrow="Product family" title={family.name} description={family.description}/><section className="b2-band"><div className="b2-wrap b2-grid-3">{family.products.map(p=><article key={p.slug} className="b2-product"><div className="b2-product-body"><h2>{p.name}</h2><p>{p.applicationHint}</p><Link className="b2-link-chip" href={"/products/"+p.slug}>Explore products →</Link></div></article>)}</div></section></>
}
