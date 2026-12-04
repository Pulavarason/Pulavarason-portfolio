# Pulavarason K — Portfolio

Next.js 15, React 19, TypeScript, Tailwind 4, Three.js / React Three Fiber / Drei, GSAP, Framer Motion, Lenis.

## Run (Node 20+)
```bash
npm install
npm run dev                 # http://localhost:3000
npm run build && npm start
```

## Contact form
The contact form submits directly to Web3Forms using `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.
Set this variable in `.env.local` for local development and in your hosting provider's
environment settings (for example, Vercel) before deploying. Web3Forms access keys are
designed for use in browser forms and can be visible in the built page.

If the key is missing or Web3Forms rejects a submission, the form shows an error and does not claim the message was sent.

## Check before publishing
- [ ] `src/data/site.ts`: email (from your old resume) and LinkedIn URL (from your old portfolio)
- [ ] Billing screenshot uses sample data; the repo is a client-branded app, so confirm you may link it
- [ ] VOLTT and Dark Knight: confirm you may show these (Voltt is a client site)
- [ ] `NEXT_PUBLIC_SITE_URL`: your final domain (canonical, sitemap, Open Graph)

## Where things live
`src/data` content · `src/components/{layout,sections,animations,three,ui}` · `src/styles/globals.css` themes

## Hero photo and loader
- Hero photo: replace `public/images/pulav-hero.webp` (transparent background, portrait shape).
- Loader: `src/components/ui/Loader.tsx` (`1800` = minimum duration in ms). Skipped for reduced motion.

## Fonts
Body and UI use TradingView's system font stack (Trebuchet MS on Windows, San Francisco on Apple). Headings use Figtree. Change `--font-ui` / `--font-head` in `src/styles/globals.css`.
