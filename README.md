# sdl.today

Premium domain acquisition landing page for **[sdl.today](https://sdl.today)** — a short `.today` name positioned for Scottsdale news, sports coverage, and local political commentary.

## Stack

- [Astro](https://astro.build) static site
- Tailwind CSS
- Cloudflare Workers Static Assets (`wrangler deploy`)

## Local development

```bash
npm install
npm run dev
```

Dev server defaults to `http://localhost:4321`. This project is often started on an uncommon port in cloud environments, for example:

```bash
npm run dev -- --host 127.0.0.1 --port 43145
```

## Build & deploy

```bash
npm run build
npm run deploy
```

`npm run deploy` builds the site and deploys the `dist/` folder with Wrangler to the `sdl-today-v1` Worker. Production pushes to `main` on GitHub also trigger Cloudflare Workers Builds.

## SEO & conversion notes

- Canonical URL, Open Graph, Twitter cards, and JSON-LD (`WebSite`, `WebPage`, `Product`/`Offer`, `Organization`, `BreadcrumbList`, `FAQPage`)
- `public/_headers` sets security headers and **indexes** the homepage (do not reintroduce `noindex` on `/` or `/index.html`)
- Mobile sticky CTA + acquisition inquiry form that opens a pre-filled mailto to `sales@desertrich.com`

## Contact

Acquisition inquiries: **sales@desertrich.com**
