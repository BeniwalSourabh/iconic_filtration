# ICONIC Filtration — Industrial V2

This branch redesigns the public Next.js website. The production branch, server actions, Prisma schema, admin authentication and company data remain separate from the UI work.

## Run the preview locally

From the repository root, using Node.js and pnpm:

```bash
pnpm install --frozen-lockfile
pnpm db:generate
pnpm dev
```

Open http://localhost:3000. Follow the repository README and `.env.example` to configure an authorized database, authentication, email and upload service for testing live backend submissions. Do not commit production secrets.

## What changed

- Photography-led landing page and modular product category cards.
- Responsive header, product mega menu and mobile navigation.
- Search, brand, application and product-family filtering using existing catalogue data, with a result count and clear-filter/empty-state controls.
- Photo/3D toggle, drag-to-orbit, rotation, zoom and reset controls for representative equipment with Three.js.
- The 3D renderer is loaded only when its viewer enters the viewport and is selected; a photo remains available if WebGL is unsupported.
- A consistent industrial design system shared by product details, brand, industry, download, blog, contact, quote and legal pages.

## 3D scope

The home page includes a representative reverse-osmosis skid. Product detail pages support illustrative geometry for RO membranes, RO housings, dosing pumps and ultrafiltration. These models are not exact manufacturer CAD drawings, not to scale, and cannot be used to infer specifications. The product photographs and verified documentation remain the authoritative visual and technical references. Other categories retain photography.

## Verify before merging

```bash
pnpm exec tsc --noEmit
pnpm build
```

Review the website at desktop, tablet and phone widths. Test product navigation, filtering, the 3D controls, document downloads and quote/contact forms. Use a staging database and test email configuration for submission testing; never send test enquiries to production.
