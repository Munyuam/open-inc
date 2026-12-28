# Open — Company Website

This is the official website for **Open**, a digital product company based in Blantyre, Malawi.

Open designs, builds and supports digital products. The site shows who Open is, what the company does, and the products Open owns and runs. The first published product is **Budgtr**, a budgeting app for Android.

## Pages

| Page | Path | What it covers |
| --- | --- | --- |
| Home | `/` | Announcement, hero, the Open approach, the code section with a laptop screen preview, products, expertise, subsidiaries and common questions |
| Products | `/products` | List of products, with links to each product page |
| Product detail | `/products/[slug]` | Details for one product, with links to the official product site |
| Company | `/company` | Who Open is and how the company is structured |
| Subsidiaries | `/subsidiaries` | Subsidiaries of Open |
| Contact | `/contact` | Contact details and a contact form |
| Not found | any unknown path | Friendly 404 page |

## Contact details shown on the site

- Email: manyumasichinga66@gmail.com
- Phone: +265 9828902705
- Location: Blantyre, Malawi

## Product links

Budgtr has its own site at <https://budgtr.openinc.site/>. The Budgtr page gives a short summary and sends visitors there for more details and to download the app.

## Tech

- Next.js 16.5.3 (App Router, Turbopack)
- React 19
- TypeScript
- CSS Modules with global brand tokens in `src/app/globals.css`
- Resend for the contact form email

Brand colours: black `#1c1c1c`, blue `#0085ff`, light blue `#4da8ff`, pale `#eef4fc`, line `#cfe1fa` and white.

## Project structure

```
src/
  app/                  Pages, layouts and global styles
    page.tsx            Home page
    products/           Product list and product detail pages
    company/            Company page
    subsidiaries/       Subsidiaries page
    contact/            Contact page and contact form server action
  components/           Shared UI pieces, header, footer, page banner and illustrations
  lib/products.ts       Product data
public/images/          Old photos (no longer used by the pages)
```

All page visuals are hand-written SVG illustrations in `src/components/illustrations/`. The site does not use stock photos of people.

## Run the site locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the production site |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript checks |

## Environment variables

Copy `.env.example` to `.env.local` and fill in the values for the contact form:

```
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

- `RESEND_API_KEY` is the API key from Resend.
- `CONTACT_TO_EMAIL` is the inbox that receives contact form messages.
- `CONTACT_FROM_EMAIL` is the verified sender address.

If these values are missing, the contact form shows a message that email delivery is not set up yet.
