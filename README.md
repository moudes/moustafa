# Digital CV Next.js Rebuild

A cleaned, mobile-first Next.js + Tailwind rebuild of the Stitch HTML design.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Edit content

Most editable website text is inside:

```text
src/data/content.ts
```

## Editable brand / logo section

The brand marquee supports text fallback, logo images, and clickable brands.

Example:

```ts
{
  name: "In Your Shoe",
  shortName: "IYS",
  logoSrc: "/logos/iys.svg",
  href: "https://example.com"
}
```

If `logoSrc` is missing, the section shows `shortName` or `name` as text. If `href` is added, the brand becomes clickable.

Place logo files in:

```text
public/logos/
```

## Add CV PDF

Place your PDF in:

```text
public/Mustafa-ElDessoky-CV.pdf
```

The Download CV button already points to that path.

## Deploy to Vercel

Push this folder to GitHub, then import the repository into Vercel as a Next.js project.
