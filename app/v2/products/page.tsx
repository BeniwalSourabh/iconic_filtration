import { ProductVisual } from "@/components/v2/product-visual";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Filter, PackageSearch, Search, SlidersHorizontal } from "lucide-react";
import { ConceptBPageHero } from "@/components/v2/concept-b-shell";
import { getV2ProductBrand, getV2ProductImage } from "@/components/v2/product-utils";
import { companyPartners, getCompanyProductsForProduct } from "@/data/company-partners";
import { productRecords, productTaxonomy } from "@/data/product-taxonomy";

type ProductSearch = Record<string, string | string[] | undefined>;

function value(params: ProductSearch | undefined, name: string) {
  const item = params?.[name];
  return (typeof item === "string" ? item : item?.[0] ?? "").trim();
}

export default async function ConceptBProductsPage({ searchParams }: { searchParams?: Promise<ProductSearch> }) {
  const params = await searchParams;
  const query = value(params, "query");
  const brand = value(params, "brand");
  const family = value(params, "family");
  const category = value(params, "category");
  const application = value(params, "application");

  const products = productRecords.filter(product => {
    const brandNames = new Set([getV2ProductBrand(product), ...getCompanyProductsForProduct(product.slug).map(item => item.company.name)]);
    const haystack = [
      product.name, product.description, product.applicationHint, product.family.name,
      ...product.applications, ...product.selectionNotes, ...brandNames,
      ...getCompanyProductsForProduct(product.slug).flatMap(x=>[x.name,x.slug,x.description??""]),
    ].join(" ").toLowerCase();
    return (!query || query.toLowerCase().split(/\s+/).every(part => haystack.includes(part)))
      && (!brand || [...brandNames].some(item => item.toLowerCase() === brand.toLowerCase()))
      && (!family || family === product.family.slug)
      && (!category || category === product.slug)
      && (!application || application.toLowerCase().split(/\s+/).every(part => haystack.includes(part)));
  });

  const brandOptions = [...new Set([...companyPartners.map(company => company.name), ...productRecords.map(getV2ProductBrand)])].sort();
  const families = [{ name: "All products", slug: "" }, ...productTaxonomy];
  function familyHref(slug: string) {
    const queryParams = new URLSearchParams();
    if (slug) queryParams.set("family", slug);
    if (query) queryParams.set("query", query);
    if (brand) queryParams.set("brand", brand);
    if (application) queryParams.set("application", application);
    return queryParams.size ? `/products?${queryParams}` : "/products";
  }

  return <>
    <ConceptBPageHero eyebrow="Product catalogue" title="Find the right filtration equipment." description="Explore water-treatment products from our existing catalogue. Browse product categories, compare application guidance and request technical information." action={<Link href="/request-quote" className="b2-button">Talk to our team <ArrowUpRight size={18}/></Link>} />
    <section className="b2-band-tight industrial-product-list">
      <div className="b2-wrap">
        <form action="/products" className="industrial-filter-form">
          <label className="b2-field">
            <span>Search products</span>
            <div className="industrial-search-field"><Search size={17}/><input className="b2-input" name="query" type="search" placeholder="RO membranes, dosing pumps..." defaultValue={query}/></div>
          </label>
          <label className="b2-field">
            <span>Brand</span>
            <select className="b2-select" name="brand" defaultValue={brand}>
              <option value="">All brands</option>
              {brandOptions.map(name => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label className="b2-field">
            <span>Application</span>
            <input className="b2-input" name="application" placeholder="e.g. boiler feed" defaultValue={application}/>
          </label>
          <label className="b2-field">
            <span>Product family</span>
            <select className="b2-select" name="family" defaultValue={family}>
              <option value="">All families</option>
              {productTaxonomy.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
            </select>
          </label>
          {category && <input type="hidden" name="category" value={category}/>}
          <button type="submit" className="b2-button">Apply filters <Filter size={17}/></button>
        </form>
        <div className="industrial-filter-tabs" aria-label="Product families">
          {families.map(item => <Link key={item.slug} href={familyHref(item.slug)} className={item.slug === family ? "active" : ""} aria-current={item.slug === family ? "page" : undefined}>{item.name}</Link>)}
        </div>
        <div className="industrial-results-head">
          <h2>{products.length} {products.length === 1 ? "product" : "products"}{category ? " in this category" : ""}</h2>
          <div>{(query || brand || family || category || application) && <Link href="/products">Clear filters</Link>}</div>
        </div>
        {products.length ? <div className="b2-grid-3 industrial-products-grid">
          {products.map(product => {
            const image = getV2ProductImage(product);
            return <article key={product.slug} className="b2-product">
              <Link href={`/products/${product.slug}`} className="b2-product-media">
                <ProductVisual image={image} sizes="(max-width: 720px) 90vw, (max-width: 1100px) 45vw, 370px"/>
              </Link>
              <div className="b2-product-body">
                <div className="b2-pill-row"><span className="b2-pill">{getV2ProductBrand(product)}</span><span className="b2-pill">{product.family.name}</span></div>
                <h3>{product.name}</h3><p>{product.applicationHint}</p>
                <div className="b2-product-actions">
                  <Link href={`/products/${product.slug}`} className="b2-link-chip">View details <ArrowRight size={15}/></Link>
                  <Link href={`/request-quote?product=${encodeURIComponent(product.name)}`} className="b2-link-chip b2-link-strong">Get quote</Link>
                  <Link href={"/engineering?tab=Quotation&product="+encodeURIComponent(product.slug)} className="b2-link-chip">Add to basket</Link>
                </div>
              </div>
            </article>;
          })}
        </div> : <div className="industrial-empty">
          <PackageSearch size={43}/><h3>No matching products</h3><p>Try a different keyword or clear the filters to browse the complete catalogue.</p><Link href="/products" className="b2-button">Clear filters</Link>
        </div>}
      </div>
    </section>
    <section className="industrial-cta">
      <div className="b2-wrap industrial-cta-grid">
        <div><span className="b2-kicker">Technical selection</span><h2>Need to confirm specifications?</h2><p>Share flow, pressure, micron rating and application requirements with our team for verified product guidance.</p></div>
        <Link href="/request-quote" className="b2-button">Request technical support <SlidersHorizontal size={18}/></Link>
      </div>
    </section>
  </>;
}
