# NexusQR — AI-Powered QR Code Generator

A premium free QR code generator SaaS with a futuristic AI aesthetic. Generates, customizes, and exports QR codes entirely client-side with no account required.

## Run & Operate

- `pnpm --filter @workspace/qr-generator run dev` — run the frontend (PORT env required)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite + Tailwind CSS v4
- Routing: wouter
- QR Generation: qr-code-styling (client-side, no backend)
- PDF Export: jspdf
- Blog: react-markdown with static data
- Animations: framer-motion, tw-animate-css
- UI: shadcn/ui components
- Theme: next-themes (dark mode default)

## Where things live

- `artifacts/qr-generator/src/` — all frontend source
- `src/components/qr/` — QR generator components (QRGenerator, QRCustomizer, QRPreview, QRTypeForm, QRTypeSelector)
- `src/components/home/` — homepage section components
- `src/components/layout/` — Navbar, Footer, RootLayout
- `src/pages/` — all page components
- `src/data/qr-types.ts` — QR type definitions and data formatters
- `src/data/blog-posts.ts` — 10 static SEO-focused blog posts
- `src/hooks/useQRCode.ts` — QR generation logic (qr-code-styling wrapper)
- `src/hooks/useSeo.ts` — dynamic meta tags / OG tags per page
- `public/robots.txt`, `public/sitemap.xml` — SEO files

## Architecture decisions

- QR generation is 100% client-side — no backend API needed for core product
- Blog is static TypeScript data (no CMS) — fast, zero latency, SEO-friendly when SSR is added later
- `useQRCode` returns `getRawData` instead of `qrCodeInstance` to avoid stale ref captures
- `handleTypeChange` in QRGenerator formats data for the new type at call time to avoid stale closure on `activeType`
- `useSeo` is always called unconditionally in BlogPostPage before early returns (React hooks rule)

## Product

- Homepage with live inline QR preview in the hero
- Full generator at /generator: 13 QR types, full customization panel, PNG/JPG/SVG/PDF download
- Features, Pricing (Free + Pro "coming soon"), Blog (10 SEO posts), About, Contact, Privacy, Terms, Sitemap, 404 pages
- Dark mode default, light mode toggle in nav
- Fully responsive mobile-first design

## User preferences

_Populate as you build._

## Gotchas

- Template literals in the blog-posts.ts fullContent strings must have backticks escaped as `\`` if they appear as markdown inline code
- qr-code-styling's `Extension` type is not exported — use string union types for the extension parameter directly
- `getRawData('png')` returns `Blob | Buffer` depending on environment — handle both in PDF export

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
