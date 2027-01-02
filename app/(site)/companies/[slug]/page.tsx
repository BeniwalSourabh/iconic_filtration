import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Download } from "lucide-react";
import { companyPartners, getCompanyPartnerBySlug } from "@/data/company-partners";
import { getCompanyProductVisual } from "@/components/v2/product-utils";
import { ProductVisual } from "@/components/v2/product-visual";

export function generateStaticParams(){return companyPartners.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const company=getCompanyPartnerBySlug((await params).slug);
 return company?{title:`${company.name} products | Iconic Filtration`,description:company.summary,alternates:{canonical:"/companies/"+company.slug}}: {};
}
export default async function BrandPage({params}:{params:Promise<{slug:string}>}){
 const company=getCompanyPartnerBySlug((await params).slug); if(!company)notFound();
 return <><section className="b2-page-hero"><div className="b2-wrap b2-page-hero-grid"><div><Link href="/companies" className="b2-kicker">Brands we supply</Link><h1>{company.name}</h1><p>{company.summary}</p><Link href={`/request-quote?product=${encodeURIComponent(company.name)}`} className="b2-button mt-6">Request a quote <ArrowUpRight size={18}/></Link></div><div className="cinematic-brand-hero"><Image src={company.logoPath} alt={company.logoAlt} width={290} height={130} className="object-contain"/></div></div></section>
 <section className="b2-band"><div className="b2-wrap">
 {company.catalogPath && <Link className="b2-link-chip" href={company.catalogPath}><Download size={18}/> {company.catalogLabel ?? "Manufacturer catalogue"}</Link>}
 {company.categories.length ? company.categories.map(category=><section key={category.slug} className="cinematic-brand-category"><h2 className="b2-title">{category.name}</h2><p className="b2-lead">{category.description}</p><div className="b2-grid-3">{category.products.map(product=><article className="b2-product" key={product.slug}><div className="b2-product-media"><ProductVisual image={getCompanyProductVisual(product)} sizes="(max-width:700px) 90vw, 380px"/></div><div className="b2-product-body"><h3>{product.name}</h3><p>{product.description}</p><div className="b2-product-actions">{product.productSlug&&<Link href={`/products/${product.productSlug}`} className="b2-link-chip">Category details</Link>}<Link href={`/request-quote?product=${encodeURIComponent(product.name)}`} className="b2-link-chip b2-link-strong">Request quote</Link><Link href={"/engineering?tab=Quotation&product="+encodeURIComponent(company.slug+":"+product.slug)} className="b2-link-chip">Add to basket</Link></div></div></article>)}</div></section>) : <p className="b2-lead mt-6">Model-specific catalogue information is available on request.</p>}
 </div></section></>;
}
