import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Beaker, Building2, Download,
  Droplet, Factory, FileText, FlaskConical, Gauge, Globe2, HeartPulse,
  Hotel, Layers3, PackageCheck, Search, ShieldCheck, TestTube2, Wrench,
} from "lucide-react";
import { ConceptBBrandRail, ConceptBSectionHead } from "@/components/v2/concept-b-shell";
import { IndustrialModel } from "@/components/v2/industrial-model";
import { getV2ProductBrand, getV2ProductImage } from "@/components/v2/product-utils";
import { industryPages } from "@/data/site-content";
import { popularTechnicalResources, technicalResources } from "@/data/technical-resources";
import { productRecords } from "@/data/product-taxonomy";

const categories = [
  { slug: "ro-membranes", label: "RO membranes" },
  { slug: "ro-housings", label: "Pressure vessels & housings" },
  { slug: "dosing-pumps", label: "Dosing pumps" },
  { slug: "wastewater-filtration-systems", label: "Ultrafiltration" },
].flatMap((category) => {
  const product = productRecords.find((p) => p.slug === category.slug);
  return product ? [{ ...category, product, image: getV2ProductImage(product) }] : [];
});

const featuredProducts = ["domestic-ro-membranes", "ro-antiscalant", "ro-controller-instruments", "filter-cartridges", "filter-media", "frp-vessels"]
  .flatMap((slug) => productRecords.filter((product) => product.slug === slug));

const industryIcons = [Gauge, Building2, TestTube2, FlaskConical, Beaker, Wrench, HeartPulse, Hotel];
const industries = industryPages.slice(0, 8);
const resources = technicalResources.filter((resource) => popularTechnicalResources.includes(resource.href)).slice(0, 4);

export default function ConceptBHomePage() {
  return (
    <div className="industrial-home">
      <section className="industrial-hero" aria-labelledby="hero-title">
        <Image src="/images/homepage-filtration-hero-1600.jpg" alt="Industrial water-treatment equipment with stainless steel pumps, pressure vessels and pipework" fill priority sizes="100vw" className="industrial-hero-bg" />
        <div className="industrial-hero-scrim" aria-hidden="true" />
        <div className="b2-wrap industrial-hero-inner">
          <div className="industrial-hero-copy">
            <span className="b2-kicker"><span className="industrial-line" /> Industrial &amp; commercial water treatment</span>
            <h1 id="hero-title">Precision in<br />every <em>drop.</em></h1>
            <p>Water filtration components and technical product selection for OEMs, EPC contractors, system integrators and industrial facilities.</p>
            <div className="b2-hero-actions">
              <Link href="/products" className="b2-button">Explore products <ArrowUpRight size={18} /></Link>
              <Link href="/request-quote" className="b2-ghost">Request a quote <ArrowRight size={18} /></Link>
            </div>
          </div>
          <div className="industrial-hero-label">
            <span>ICONIC FILTRATION AND ENGINEERS LLP</span>
            <strong>India &amp; international supply</strong>
            <Link href="#product-families" aria-label="Explore product families"><ArrowDownRight size={22}/></Link>
          </div>
        </div>
      </section>
      <section className="industrial-trust">
        <div className="b2-wrap industrial-trust-grid">
          <div><ShieldCheck size={25}/><span><strong>MSME registered</strong><small>Established business</small></span></div>
          <div><PackageCheck size={25}/><span><strong>Partner-brand sourcing</strong><small>Product and catalogue support</small></span></div>
          <div><Wrench size={25}/><span><strong>Technical guidance</strong><small>Application-based selection</small></span></div>
          <div><Globe2 size={25}/><span><strong>India &amp; international</strong><small>Delhi and Noida operations</small></span></div>
        </div>
      </section>
      <ConceptBBrandRail />

      <section className="b2-band industrial-catalogue" id="product-families">
        <div className="b2-wrap">
          <ConceptBSectionHead eyebrow="Product portfolio" title="The components behind better water." description="Explore our core filtration and water-treatment product categories." action={<Link href="/products" className="b2-link-chip">All products <ArrowRight size={17}/></Link>} />
          <div className="industrial-category-grid">
            {categories.map(({ slug, label, product, image }) => (
              <Link key={slug} href={`/products/${slug}`} className="industrial-category">
                <div className="industrial-category-visual">
                  <Image src={image.src} alt={image.alt} fill sizes="(max-width: 600px) 86vw, (max-width: 1000px) 45vw, 25vw" />
                  <span className="industrial-card-link" aria-hidden="true"><ArrowUpRight size={24}/></span>
                </div>
                <div className="industrial-category-body">
                  <span>{getV2ProductBrand(product)}</span>
                  <h3>{label}</h3>
                  <p>{product.applicationHint}</p>
                  <strong>Explore category <ArrowRight size={16}/></strong>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="industrial-showcase">
        <div className="b2-wrap industrial-showcase-grid">
          <div className="industrial-showcase-copy">
            <span className="b2-kicker">Interactive equipment showcase</span>
            <h2>See how the system comes together.</h2>
            <p>Inspect a representative reverse-osmosis skid from different angles, then explore the membranes, pressure vessels and pumps that make up water-treatment systems.</p>
            <div className="industrial-feature-list">
              <div><Layers3/><span>Inspect components in three dimensions</span></div>
              <div><Droplet/><span>Explore filtration and water-treatment equipment</span></div>
              <div><FileText/><span>Request verified technical documentation</span></div>
            </div>
            <Link href="/products" className="b2-button">Browse components <ArrowRight size={18}/></Link>
          </div>
          <IndustrialModel kind="skid" title="Reverse-osmosis skid" image={{ src: "/images/homepage-filtration-hero-1600.jpg", alt: "Industrial reverse osmosis equipment" }} initialMode="model" />
        </div>
      </section>

      <section className="b2-band industrial-finder">
        <div className="b2-wrap industrial-finder-grid">
          <div>
            <span className="b2-kicker">Product finder</span>
            <h2 className="b2-title">Find the right component.</h2>
            <p className="b2-lead">Search existing product records by name, brand or application.</p>
          </div>
          <form action="/products" className="industrial-finder-form">
            <label className="b2-field">
              <span>Product or application</span>
              <input className="b2-input" name="query" type="search" placeholder="e.g. RO membrane" />
            </label>
            <label className="b2-field">
              <span>Product family</span>
              <select className="b2-select" name="family" defaultValue="">
                <option value="">All product families</option>
                {[...new Map(productRecords.map(product => [product.family.slug, product.family])).values()].map(family => <option key={family.slug} value={family.slug}>{family.name}</option>)}
              </select>
            </label>
            <button className="b2-button" type="submit">Find products <Search size={17}/></button>
          </form>
        </div>
      </section>

      <section className="b2-band industrial-extra-products">
        <div className="b2-wrap">
          <ConceptBSectionHead eyebrow="Additional components" title="Complete your water-treatment system." action={<Link href="/products" className="b2-link-chip">View catalogue <ArrowRight size={16}/></Link>} />
          <div className="b2-carousel">
            {featuredProducts.map(product => {
              const image = getV2ProductImage(product);
              return <article key={product.slug} className="b2-product">
                <Link href={`/products/${product.slug}`} className="b2-product-media"><Image src={image.src} alt={image.alt} fill sizes="340px"/></Link>
                <div className="b2-product-body">
                  <span className="b2-pill">{getV2ProductBrand(product)}</span>
                  <h3>{product.name}</h3><p>{product.applicationHint}</p>
                  <div className="b2-product-actions">
                    <Link href={`/products/${product.slug}`} className="b2-link-chip">Details <ArrowRight size={15}/></Link>
                    <Link href={`/request-quote?product=${encodeURIComponent(product.name)}`} className="b2-link-chip b2-link-strong">Get quote</Link>
                  </div>
                </div>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="b2-band b2-band-dark industrial-industry-section">
        <div className="b2-wrap">
          <ConceptBSectionHead eyebrow="Industries we serve" title="Solutions for demanding environments." action={<Link href="/industries" className="b2-ghost">All industries <ArrowRight size={16}/></Link>} />
          <div className="b2-icon-grid">
            {industries.map((industry, index) => {
              const Icon = industryIcons[index] ?? Factory;
              return <Link key={industry.slug} href="/industries" className="b2-industry">
                <span className="b2-icon-disc"><Icon size={22}/></span>
                <h3>{industry.name}</h3><p>{industry.summary}</p>
              </Link>;
            })}
          </div>
        </div>
      </section>

      <section className="b2-band industrial-resources">
        <div className="b2-wrap b2-split">
          <div>
            <span className="b2-kicker">Technical resources</span>
            <h2 className="b2-title">Make informed decisions.</h2>
            <p className="b2-lead">Download available manufacturer catalogues, product brochures and technical information.</p>
            <Link href="/downloads" className="b2-button mt-6">Download centre <Download size={17}/></Link>
          </div>
          <div className="b2-resource-list">
            {resources.map(resource => <Link key={resource.href} href={resource.href} className="b2-resource">
              <span className="b2-icon-disc"><FileText size={21}/></span>
              <span><h3>{resource.name}</h3><p>{resource.fileType} · {resource.fileSize}</p></span>
              <Download size={18}/>
            </Link>)}
          </div>
        </div>
      </section>
      <section className="industrial-cta">
        <div className="b2-wrap industrial-cta-grid">
          <div><span className="b2-kicker">Work with ICONIC</span><h2>Let’s discuss your<br className="industrial-desktop-break"/> filtration requirements.</h2><p>Share the application, capacity and preferred products for technical review.</p></div>
          <Link href="/request-quote" className="b2-button">Request a quote <ArrowUpRight size={20}/></Link>
        </div>
      </section>
    </div>
  );
}
