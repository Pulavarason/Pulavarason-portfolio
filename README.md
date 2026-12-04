# Pulavarason K — Portfolio

Next.js 15, React 19, TypeScript, Tailwind 4, Three.js / React Three Fiber / Drei, GSAP, Framer Motion, Lenis.

## Run (Node 20+)
```bash
npm install
npm run dev                 # http://localhost:3000
npm run build && npm start
```

## Contact form (required before it can send)
1. Create a free account at https://resend.com and copy an API key.
2. `cp .env.example .env.local` and fill in `RESEND_API_KEY` and `CONTACT_TO_EMAIL`.
3. With the default `onboarding@resend.dev` sender, `CONTACT_TO_EMAIL` must be your Resend account email.
   Verify a domain in Resend to send to other addresses.
4. On Vercel, add the same variables under Settings → Environment Variables, then redeploy.

Until then the form shows an error that asks visitors to email you. It never fakes success.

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
