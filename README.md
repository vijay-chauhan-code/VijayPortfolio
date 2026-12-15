# Vijay Chauhan • Full Stack Developer

A responsive portfolio for Vijay Chauhan with internship experience, an existing-product case study, nine filterable projects, dedicated detail pages, education, a résumé and contact options.

Built with Next.js App Router, TypeScript, React, Tailwind CSS, Geist, Lucide, Zod and Resend. The pages are statically generated. The contact endpoint needs a server runtime. The site supports keyboard navigation, reduced motion, persistent dark and light themes, a native image dialog and a mobile navigation dialog.

Run `npm run perf` after a production build for a local Chromium comparison. See [performance measurements and test conditions](PERFORMANCE.md).

## Project map

```text
app/
  layout.tsx, page.tsx, globals.css
  api/contact/route.ts
  projects/[slug]/page.tsx
  icon.svg, share.png/route.tsx, robots.ts, sitemap.ts
components/
  common/     social links, reveals and counters
  layout/     header and footer
  projects/   filters, project cards and gallery
  sections/   hero, résumé and contact
  ui/         reusable section and timeline primitives
data/         profile, projects and inquiry options
hooks/        active navigation
lib/          contact links, validation, résumé configuration and SEO
public/
  images/     monogram and optional portrait
  projects/   one folder per project slug
  resume/     optional PDF
tests/        production browser audit
types/        shared data types
```

## Local development

Use Node.js 24 and npm, as tested locally. Install from the lockfile and start the development server.

```sh
npm ci
npm run dev
```

Visit [localhost](http://localhost:3000). Copy `.env.example` to `.env.local` for local configuration. In PowerShell use `Copy-Item .env.example .env.local` when the destination does not already exist. Restart after changing environment variables or supplying assets.

| Variable | Purpose |
| --- | --- |
| NEXT_PUBLIC_SITE_URL | Public site origin with protocol and no path, query or credentials. Set before building. |
| RESEND_API_KEY | Server-only Resend key with sending permission. |
| CONTACT_FROM_EMAIL | Plain email address on your verified sending domain. |
| CONTACT_TO_EMAIL | Recipient. Defaults to chauhanvijayak07@gmail.com. |

With a blank site URL the app omits absolute canonical and social image URLs and the sitemap has no entries. Set the real public origin for production, rebuild and check `/robots.txt`, `/sitemap.xml` and `/share.png`. The VC icon and 1200 × 630 sharing graphic are generated locally. The profile schema excludes phone and email.

## Contact setup

Verify a sending domain in Resend, set its DNS records as provided by Resend, and supply the server variables. Only the site origin is public. Never paste keys into source files, screenshots, Git or a NEXT_PUBLIC variable. The form checks configuration near the contact section. Without configuration visitors can still email directly. A configured sender address alone does not prove provider verification.

The API checks JSON size and fields, rejects a filled honeypot, limits attempts, and uses plain text with the visitor as Reply-To. A success response requires a provider message ID. Acceptance does not guarantee inbox delivery. After deployment send a controlled test from the form, verify receipt and check Reply-To. Check the provider dashboard before retrying an ambiguous timeout.

The in-memory limiter allows five attempts per address and 60 total per ten-minute window per instance. It assumes a trusted proxy sets the final forwarded address. Cold starts reset counters and replicas do not share them. Configure an edge rate rule for POST /api/contact or a shared store for coordinated production limits.

## Assets and content

- Replace `public/images/profile.jpg` with a square JPEG to update the hero portrait. Keep the filename unchanged and rebuild for production.
- Replace the included one-page CV at `public/resume/Vijay_Chauhan_Resume.pdf`. Rebuild to enable preview and download. Without it visitors can request a copy by email.
- The public signed letters are `public/letters/Experience-Letter.pdf` and `public/letters/Relieving-Letter.pdf`. Replace the originals under those names and run `npm run resume` to refresh the previews and `lib/letters.generated.json`. The production build also runs this step. Downloads use the original PDFs.
- Add approved public screenshots under `public/projects/<slug>/`. In `data/projects.ts`, set the optional thumbnail and gallery using objects with src and descriptive alt. For example, use a path of the form `/projects/<slug>/<filename>.webp`. Without screenshots the graphic covers show names and categories. Never publish internal product screens.
- Edit `data/profile.ts` for personal details, social links, skills, statistics, education and internship history. Keep the recipient setting, metadata copy in `lib/seo.ts`, résumé summary and test expectations in sync when changing identity or counts.
- Add projects to `data/projects.ts` using a unique numeric ID and URL slug. Include category, status, summary, overview and contribution. Only include confirmed technology, features, public URLs and media. Routes, related projects and sitemap entries derive from the list. Keep the product case study separate. Update the expected counts and URLs in the audit after intentional content changes.

## Quality checks and production

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm start
```

Run `npm run check` for all checks through the browser audit. Tests use the latest production build on a temporary loopback port with Microsoft Edge installed. To use installed Chrome, set BROWSER_CHANNEL to chrome. The audit checks both themes across 14 widths, runs axe on each page, captures local paint and layout shift samples, checks project links, keyboard navigation, filters, asset fallbacks and API validation. It clears the email key for its own process and simulates provider responses in the browser. It never sends mail. Local measurements are not field data or Lighthouse scores. Set NEXT_PUBLIC_SITE_URL before building to include canonical and sitemap assertions.

## Vercel deployment

1. Review the source and lockfile. Commit the application and .env.example to a repository you control. Exclude .env.local, other private env files, logs, build output and .vercel. Check the staged file list before pushing.
2. Import the repository into Vercel with the Next.js preset and this folder as the root. Use Node.js 24, npm ci and npm run build. Keep the server runtime for the email route.
3. Set the environment variables in project settings. Keep production mail credentials out of untrusted previews. Once the production domain is assigned, set NEXT_PUBLIC_SITE_URL and redeploy.
4. Check the home page, project routes, social preview, canonical links, sitemap and robots output on the public origin. Test the actual PDF, gallery and portrait if supplied. Confirm email delivery, rate controls and keyboard navigation before sharing.

