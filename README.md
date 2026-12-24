# Digital Protection Agency Template

A reusable Next.js website template for a digital protection agency. It includes a responsive homepage, service information, example case studies, FAQs, configurable contact pathways, SEO metadata, and structured data.

## Commercial license and third-party notices

This template is supplied under the **Commercial Single-Website License** in `LICENSE.md`.

The standard license permits one production website for either:

- The purchaser's own business; or
- One website developed for one client.

It does not permit redistribution or resale of the original reusable template, source code, or substantially reusable template package. Additional unrelated production websites require separate licenses unless otherwise agreed in writing.

Before purchasing, distributing, or using the template commercially:

1. Read `LICENSE.md` and confirm that its permitted use matches your intended project.
2. Obtain the applicable purchase/license record from the seller.
3. Review `THIRD_PARTY_NOTICES.md` for the dependency license inventory.
4. Preserve and comply with all applicable third-party license terms and notices.

**Important:** `THIRD_PARTY_NOTICES.md` is an inventory of license metadata from `package-lock.json`. It is not a substitute for the actual upstream license texts, copyright notices, or attribution materials that may need to accompany a distributed release.

The Licensor identity and contact details have been populated. Before offering the license to customers, the seller must complete the governing-law and venue arrangements, purchase and refund terms, applicable legal disclosures, and appropriate legal review.

## Requirements

- Node.js 24 or a compatible supported release
- npm 11 or a compatible supported release

## Installation

```powershell
npm ci
```

## Website configuration

### Brand and contact details

Edit `src/config/site.ts`.

Configure:

- `name`: Full agency name.
- `shortName`: Compact brand name.
- `tagline`: Agency tagline.
- `description`: Website description.
- `contact.whatsapp`: WhatsApp number with country code, digits only.
- `contact.email`: Public contact email.
- `contact.instagram`: Full Instagram profile URL.
- `contact.facebook`: Full Facebook profile URL.

Optional contact and social links can remain empty.

### Production domain

Copy `.env.example` to a new root `.env.local` file:

```env
NEXT_PUBLIC_SITE_URL=https://your-real-domain.com
```

Replace the placeholder with your actual HTTPS website origin. Keep `.env.local` private; it is excluded from Git and the release package.

Set the same variable in the production hosting environment. Public environment variables are incorporated into the application build, so rebuild after changing the production domain.

Do not publish with the example domain.

### Reviews and testimonials

The homepage does not include customer reviews by default. Add reviews only when genuine client feedback and any associated images have been verified and approved for publication. Confirm permission to publish names, quotations, and images.

### Content review

Before publishing, review service descriptions, example scenarios, FAQs, contact information, legal statements, and calls to action.

## Development

```powershell
npm run dev
```

Open `http://localhost:3000`.

## Validation

```powershell
npm run lint
npx --no-install tsc --noEmit
npm run build
```

Start the production server:

```powershell
npm run start
```

To use another port:

```powershell
npm run start -- -p 3002
```

## Important project files

| File | Purpose |
| --- | --- |
| `src/config/site.ts` | Central brand and contact configuration |
| `src/app/page.tsx` | Homepage |
| `src/app/layout.tsx` | Root layout and metadata |
| `src/app/faq/page.tsx` | FAQ page |
| `src/app/case-studies/page.tsx` | Case studies |
| `src/app/robots.ts` | Robots configuration |
| `src/app/sitemap.ts` | Sitemap generation |
| `src/components/SiteHeader.tsx` | Site navigation |
| `src/components/SiteFooter.tsx` | Site footer |
| `src/components/StructuredData.tsx` | Search-engine structured data |
| `src/app/globals.css` | Global styling |
| `LICENSE.md` | Commercial single-website license |
| `THIRD_PARTY_NOTICES.md` | Third-party dependency license inventory |

## Publishing checklist

- [ ] Configure the agency brand.
- [ ] Configure the production domain.
- [ ] Configure and test contact links.
- [ ] Add genuine, approved reviews if review material is supplied.
- [ ] Review all public-facing content.
- [ ] Run lint and TypeScript validation.
- [ ] Complete a production build.
- [ ] Test on desktop and mobile.
- [ ] Verify metadata, sitemap, and contact links.
- [x] Complete the Licensor identity and contact details in `LICENSE.md`.
- [ ] Review the commercial license and obtain appropriate legal approval.
- [ ] Review third-party license texts and include required notices in the release.

Do not publish with placeholder branding, an example domain, unconfigured contact information, or unverified testimonials.
