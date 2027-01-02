import { MotionSystem } from "./motion-system";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { IndustrialNav } from "./industrial-nav";
import { getV2ProductImage } from "./product-utils";
import { ConceptBMobileMenu } from "@/components/v2/concept-b-mobile-menu";
import { ContactNumberSelector } from "@/components/v2/contact-number-selector";
import { companyContact } from "@/data/company-contact";
import { companyPartners } from "@/data/company-partners";
import { productRecords, productTaxonomy } from "@/data/product-taxonomy";
import { brand } from "@/lib/design-system";

const links = [
  { label: "Products", href: "/products" },
  { label: "Brands", href: "/companies" },
  { label: "Industries", href: "/industries" },
  { label: "Resources", href: "/downloads" },
  { label: "Engineering", href: "/engineering" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function ConceptBShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="b2-root">
      <ConceptBHeader />
      <MotionSystem />
      <main>{children}</main>
      <ConceptBFooter />
    </div>
  );
}

export function ConceptBHeader() {
  return (
    <header className="b2-header">
      <div className="industrial-topbar">
        <div className="b2-wrap industrial-topbar-inner">
          <span><MapPin size={13}/> Delhi &amp; Noida · India &amp; international supply</span>
          <div>
            <a href={companyContact.phoneHref}><Phone size={13}/> {companyContact.phoneNumbers[0].display}</a>
            <a href={companyContact.emailHref}><Mail size={13}/> {companyContact.email}</a>
          </div>
        </div>
      </div>
      <div className="b2-nav">
        <Link href="/" className="b2-brand">
          <span className="b2-brand-mark">
            <Image src={brand.logoPath} alt="ICONIC FILTRATION AND ENGINEERS LLP logo" width={76} height={46} priority />
          </span>
          <span className="b2-brand-copy">
            <span className="b2-brand-name">ICONIC FILTRATION</span>
            <span className="b2-brand-sub">AND ENGINEERS LLP</span>
          </span>
        </Link>
        <IndustrialNav links={links} products={["ro-membranes", "ro-housings", "dosing-pumps", "wastewater-filtration-systems"].flatMap(slug => {
          const product = productRecords.find(item => item.slug === slug);
          return product ? [{ name: product.name, slug: product.slug, image: getV2ProductImage(product) }] : [];
        })} />
        <div className="b2-actions">
          <Link href="/request-quote" className="b2-button">Request quote <ArrowUpRight size={17} /></Link>
        </div>
        <ConceptBMobileMenu links={links} />
      </div>
    </header>
  );
}

export function ConceptBBrandRail() {
  const order = ["hydranautics","dax","seko","nextgen","chemsel","fenton"];
  const brands = [...companyPartners].sort((a,b)=>order.indexOf(a.slug)-order.indexOf(b.slug));

  return (
    <section className="b2-brand-rail" aria-label="Brands we supply">
      <div className="industrial-brand-head">Brands we supply</div>
      <div className="b2-brand-track">
        {brands.map((company, index) => (
          <Link key={`${company.slug}-${index}`} href={`/companies/${company.slug}`} className="b2-logo-tile">
            <Image src={company.logoPath} alt={company.logoAlt} fill sizes="176px" />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function ConceptBPageHero({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <section className="b2-page-hero">
      <div className="b2-wrap b2-page-hero-grid">
        <div>
          <span className="b2-kicker">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {action ? <div>{action}</div> : null}
      </div>
    </section>
  );
}

export function ConceptBSectionHead({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="b2-section-head">
      <div>
        <span className="b2-kicker">{eyebrow}</span>
        <h2 className="b2-title">{title}</h2>
      </div>
      <div>
        {description ? <p className="b2-lead">{description}</p> : null}
        {action ? <div className="mt-5">{action}</div> : null}
      </div>
    </div>
  );
}

export function ConceptBFooter() {
  const productLinks = productTaxonomy.flatMap((family) => family.products).slice(0, 6);

  return (
    <footer className="b2-footer">
      <div className="b2-footer-grid">
        <div>
          <div className="b2-brand">
            <span className="b2-brand-mark">
              <Image src={brand.logoPath} alt="ICONIC logo" width={76} height={46} />
            </span>
            <span className="b2-brand-copy">
              <span className="b2-brand-name">ICONIC FILTRATION</span>
              <span className="b2-brand-sub">AND ENGINEERS LLP</span>
            </span>
          </div>
          <p className="mt-5">
            ICONIC FILTRATION AND ENGINEERS LLP supplies water filtration products and engineering-led product selection
            support for industrial and commercial requirements.
          </p>
          <Link href="/request-quote" className="b2-button mt-6">
            Start Requirement <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div>
          <h2>Quick Links</h2>
          <div className="b2-footer-links">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/products">Products</Link>
            <Link href="/industries">Industries</Link>
            <Link href="/companies">Brands</Link>
            <Link href="/downloads">Downloads</Link>
            <Link href="/blog">Insights</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h2>Products</h2>
          <div className="b2-footer-links">
            {productLinks.map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}`}>
                {product.name}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2>Contact</h2>
          <div className="b2-footer-links">
            <ContactNumberSelector action="phone" />
            <ContactNumberSelector action="whatsapp" />
            <a href={companyContact.emailHref}>
              <Mail className="mr-2 inline h-4 w-4" /> {companyContact.email}
            </a>
            {companyContact.offices.map((office) => (
              <a key={office.id} href={office.directionsHref} target="_blank" rel="noreferrer">
                <MapPin className="mr-2 inline h-4 w-4" /> {office.title}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="b2-footer-bottom">
        <p>Copyright (c) {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <div className="flex flex-wrap gap-5">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms & Conditions</Link>
          <Link href="/cookie-policy">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
}
