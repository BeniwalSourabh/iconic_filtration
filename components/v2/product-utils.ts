import { companyPartners, getCompanyProductsForProduct, type CompanyCatalogProduct } from "@/data/company-partners";
import type { ProductRecord } from "@/data/product-taxonomy";

export type ProductVisual = { src: string | null; alt: string; caption: string };
const matches = companyPartners.flatMap(company => company.categories.flatMap(category => category.products.map(product => ({...product, manufacturer: company.name}))));
const usage = new Map<string,number>();
for (const p of matches) if (p.imagePath) usage.set(p.imagePath, (usage.get(p.imagePath) ?? 0) + 1);

/** A shared series image is not an exact model photograph. Display it only at category level. */
export function getCompanyProductVisual(product: CompanyCatalogProduct): ProductVisual {
  const path = product.imagePath;
  if (!path || (usage.get(path) ?? 0) > 1) return {src: null, alt: "", caption: "Model-specific photograph pending confirmation"};
  return {src: path, alt: product.imageAlt ?? product.name, caption: "Existing catalogue image · exact variant subject to confirmation"};
}

const preferred: Record<string,string> = {
  "ro-membranes": "cpa-ld-membranes",
  "ro-housings": "4-inch-end-entry-membrane-housings",
  "dosing-pumps": "kosmo-mm2",
  "wastewater-filtration-systems": "uf-8585-ultrafiltration-membrane",
};
export function getV2ProductImage(product: ProductRecord): ProductVisual {
  const items = getCompanyProductsForProduct(product.slug);
  const item = items.find(p=>p.slug===preferred[product.slug] && p.imagePath) ?? items.find(p=>p.imagePath);
  if (item?.imagePath) return {
    src: item.imagePath,
    alt: item.imageAlt ?? item.name,
    caption: `Catalogue example · ${item.company.name} ${(usage.get(item.imagePath) ?? 0) > 1 ? "series" : item.name}`,
  };
  return {src:null, alt:"",caption:"Product photograph pending confirmation"};
}

export function getV2ProductBrand(product: ProductRecord) {
  const brands = [...new Set(getCompanyProductsForProduct(product.slug).map(p=>p.company.name))];
  return brands.length ? brands.join(" / ") : "Brand on request";
}

export function getV2RelatedProducts(product: ProductRecord, products: ProductRecord[], limit = 4) {
  return products.filter((item) => item.family.slug === product.family.slug && item.slug !== product.slug).slice(0, limit);
}
