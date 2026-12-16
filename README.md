# Faraz Ansari: portfolio

Personal portfolio built with **Next.js 16 (App Router) + TypeScript**.

- **Animation:** Framer Motion (text reveals, scroll parallax, 3D orbit of project cards, tilt cards, animated tabs)
- **3D:** Three.js, React Three Fiber and Drei (the glossy orb in the Stack section, loaded lazily)
- **Smooth scrolling:** Lenis
- **Fonts:** Inter Tight and Instrument Serif, self-hosted via Fontsource (no layout shift, no third-party requests)
- **Images:** `next/image` with blur placeholders and responsive sizes

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Deploy (Vercel, recommended)

1. Push this folder to a GitHub repo.
2. Import it on vercel.com. No settings needed.
3. In Project Settings → Environment Variables, set `NEXT_PUBLIC_SITE_URL` to your final domain (for example `https://farazansari.dev`). It defaults to `https://faraz-portfolio-six.vercel.app`.

Static hosting (Netlify, GitHub Pages, S3): `STATIC_EXPORT=1 npm run build` writes a fully static site to `out/`.

## SEO built in

- Title, description, keywords, canonical URL and author in `app/layout.tsx` (Next.js Metadata API)
- Open Graph and Twitter cards with a 1200×630 social image (`public/og.jpg`)
- JSON-LD structured data: `Person` (job, skills, employer, education, LinkedIn/LeetCode/TUF profiles), `WebSite`, `ProfilePage` and the project list
- `sitemap.xml`, `robots.txt` and a web manifest generated from `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`
- One `h1`, semantic sections with labelled headings, descriptive `alt` text, real links to each product
- Page is statically prerendered, so all content is in the HTML for crawlers; the heavy 3D scene loads only when scrolled to

After deploying:

1. Add the site in [Google Search Console](https://search.google.com/search-console), verify it (paste the token into `verification` in `app/layout.tsx`), and submit `/sitemap.xml`.
2. Do the same in Bing Webmaster Tools.
3. Put the site URL on LinkedIn, GitHub, LeetCode and your resume. Links from those profiles are what help Google rank you for your name.
4. Test the structured data with Google's [Rich Results Test](https://search.google.com/test/rich-results).

## Contact form (emails you, no backend)

The form posts straight from the browser to [Web3Forms](https://web3forms.com), a free form-to-email service (250 messages a month on the free plan). Messages land in your inbox, and hitting Reply goes to the visitor.

1. Go to https://web3forms.com, enter **raibansari919@gmail.com** and click **Create Access Key**. The key arrives by email.
2. **Locally:** copy `.env.example` to `.env.local` and paste the key:
   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your-key-here
   ```
   Restart `npm run dev`.
3. **On Vercel:** Project → Settings → Environment Variables → add `NEXT_PUBLIC_WEB3FORMS_KEY` with the same key, then redeploy (the key is baked in at build time).
4. Send yourself a test message from the live site. Check spam the first time and mark it "Not spam".

The key is safe to expose in the browser: it can only send mail to your address. In the Web3Forms dashboard you can also restrict it to your domain. If no key is set, the form falls back to opening the visitor's email app.

## Editing content

All text comes from `lib/site.ts`. Photos live in `assets/` (used by the page) and `public/images/` (used for search and social previews).

# Portfolio 2026
My new developer portfolio built with Next.js.
