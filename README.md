# Zevu

Website studio for restaurants, bars and coffee shops in Spain. Next.js (App Router) on Vercel.

## Structure

| Path | What it is |
| --- | --- |
| `lib/content/en.ts`, `lib/content/es.ts` | All site copy, one file per language, sharing one type. Change prices and wording in both. |
| `app/(en)/…` | English pages at the root: `/`, `/restaurants`, `/bars`, `/coffee-shops`, `/other-businesses`, `/blog`, `/contact` |
| `app/(es)/es/…` | Spanish pages: `/es`, `/es/restaurantes`, `/es/bares`, `/es/cafeterias`, `/es/otros-negocios`, `/es/blog`, `/es/contacto` |
| `lib/content/work.ts` | Case studies at `/work` and `/es/proyectos`. Add one by adding an entry here and its images in `public/work/`. |
| `lib/content/areas.ts` | The local pages (Málaga, Costa del Sol, Costa Blanca, Mallorca). Copy is in one file per area, the shared package list in `area-shared.ts`, and the layout in `components/site/views/AreaView.tsx`. The footer, the restaurant pages, the language switch and the sitemap follow this list. |
| `components/concepts/`, `lib/content/concepts/` | The working concept websites for Ondina and Raíz (`/work/<slug>/website`, `/es/proyectos/<slug>/web`). Not in the sitemap and set to noindex, because the venues are imaginary. Their booking forms send nothing. Screenshots of them on the case studies are in `public/work/*-site-*`: retake them after a design change. |
| `components/site/views/` | Page layouts shared by both languages |
| `app/site.css` | The public site's styles: Inter Tight, black on white, one orange (`--accent`, text on it is always black). Fraunces is only in the logo (`lib/fonts-logo.ts`, a file with just its letters) and in the venues' designs. |
| `lib/content/home-photos.ts` | The homepage photos and their alt text. Files are in `public/work/`, cropped and in four widths. |
| `lib/articles/` | Blog articles: model, storage, SEO checklist |
| `lib/articles/seed/` | Articles shipped in code (one EN + ES pair per file) |
| `public/preview/<slug>/` | Free website previews for leads, see below |
| `app/admin/` | Admin panel: articles, enquiries, Analytics, Search Console |

## Articles

Articles shipped in `lib/articles/seed/` are merged with articles created or edited in the admin.
Admin changes are stored in Redis (Vercel KV / Upstash) in production and in `data/articles.json`
locally. Editing a seed article in the admin saves a copy that overrides the code version; "Restore
original" removes the copy.

Each article has a language, a translation group (links the EN and ES versions for hreflang and the
language switch), a sector, a focus keyword, SEO title and description, and FAQs (marked up as
FAQPage). The editor scores each article against an on-page SEO checklist (`lib/articles/seo.ts`).

Covers are line drawings with one spot of orange in `components/site/ArticleArt.tsx`, one per translation group. An article without one shows its focus
keyword on a flat colour, and a cover photo set in the admin replaces both.

The "Keep reading" block and the guides on the service pages are hand-set in `lib/articles/related.ts`. Add new
articles there, and keep every article in at least two other articles' lists.

When a page's own content changes, update its date in `lib/content/updated.ts` (used for `lastmod` in the sitemap),
or `updatedAt` for an article.

Article tables go in `<div class="zv-atable">`. The admin's editor has no table or figure support, so opening and
saving an article that has them (cost, digital menu, not on Google Maps, restaurant website) would drop them. Edit
those in `lib/articles/seed/`.

## Search engines

- `lib/sitemap.ts` lists every public page. The sitemap and IndexNow both use it.
- IndexNow: after each production deploy, `.github/workflows/indexnow.yml` calls `/api/indexnow`, which compares the
  sitemap with the last accepted submission (saved in Redis) and sends only pages that are new, changed or removed.
  It runs after the deploy, so it can't block one, and only production submits. `GET /api/indexnow` shows the last
  submission and its response code. The key is public by design and lives in `public/<key>.txt`.
- `lib/business.ts` holds the business id, description and profile links (`sameAs`) used in the schema.

## Website previews

Free one-page previews for leads, at `https://www.zevu.cc/preview/<slug>`. Plain static HTML, no framework.

**Add one:** create `public/preview/<slug>/index.html` with images in `public/preview/<slug>/photos/`, then
push to `main`. Slugs use lowercase letters, digits and hyphens; `kit` is taken. Every page needs:

- `<meta charset="utf-8">` and `<meta name="robots" content="noindex,nofollow">` in the head
- sections marked `data-z="hero"`, `hours`, `menu`, `find` and `contact`
- before `</body>`:
  `<script src="/preview/kit/preview-bar.js"></script><script src="/preview/kit/qa.js"></script>`
- full paths for its own files, e.g. `/preview/<slug>/photos/bar.jpg`. The URL has no trailing slash, so
  `photos/bar.jpg` would not load.
- no third-party scripts: previews share an origin with `/admin`, so a script there could act as a signed-in admin.

**More pages:** add `public/preview/<slug>/<page>/index.html`, served at `/preview/<slug>/<page>`. Subpages follow the
same rules, but only need the `data-z="hero"` section.

**Check it:** open `/preview/<slug>?qa=1`, and each subpage the same way. The page title must say `QA:PASS`; otherwise it lists what failed.

**Take one down:** delete `public/preview/<slug>/` and push to `main`. Cached copies can last 5 minutes.

**Private files:** never commit `leads.csv`, or a preview's `brief.md`, `research/` or `photos/cut/`. They are in
`.gitignore`; don't override it with `git add -f`. Anything committed under `public/` is served publicly.

`public/preview/test/` only tests the setup. Delete it once the first real preview is live.

## Environment

| Variable | Purpose |
| --- | --- |
| `ADMIN_EMAIL` | Admin login and where enquiries are emailed. The password is set via an emailed link (`/admin/forgot`) and stored only as a scrypt hash in Redis. |
| `RESEND_API_KEY` | Resend API key (secret). Sends enquiry notifications and password-reset links. |
| `RESEND_FROM` | Sender, e.g. `Zevu <hello@zevu.cc>` once the domain is verified in Resend. Defaults to `onboarding@resend.dev`. |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` (or Upstash equivalents) | Leads, articles, admin password hash, sessions and rate limits. Required for admin login in production. |
| `NEXT_PUBLIC_WHATSAPP` | Overrides the WhatsApp number for wa.me links (default `358505700752`). The displayed number (`PHONE_DISPLAY` in `lib/seo.ts`) and the legal pages are not changed by it. |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin, defaults to `https://www.zevu.cc` |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID. Loads only if the visitor accepts Statistics in the cookie banner, with consent signals for Google Ads (`CookieConsent.tsx`). Google Ads imports `generate_lead` and `whatsapp_click` from Analytics: don't add a separate Ads tag, which would count leads twice. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel ID (public), defaults to Zevu's pixel. Loads only if the visitor accepts Advertising in the cookie banner. The live pixel is always off on Vercel preview deployments. Set it empty to turn it off elsewhere. |
| `GOOGLE_SERVICE_ACCOUNT_JSON`, `GOOGLE_GA4_PROPERTY_ID`, `GOOGLE_SEARCH_CONSOLE_SITE_URL` | Admin Analytics and Search Console pages |

## Conversions

A contact or demo form accepted by the server sends the GA4 event `generate_lead`, and a click on a
WhatsApp link sends `whatsapp_click` (`lib/ga.ts`), only if the visitor accepted Statistics. Use
`WhatsAppLink` or `WhatsAppButton` (`components/site/WhatsApp.tsx`) for every WhatsApp link.
The `/demo` pages have their own short form (`PreviewForm`, copy in `lib/content/preview.ts`): one contact field, saved as
email or phone, so a lead can lack an email and a name. The other pages use `DemoForm` and `lib/content/demo.ts`.
If the visitor accepted Advertising, the Meta Pixel gets `Lead` for a demo form and `Contact` for a WhatsApp click,
plus the custom event `Enquiry` for both, so ads can optimise for the two together. `/admin/analytics` shows it by channel, landing page and
conversion page, together with any other event marked as a key event in GA4.

Our ad links carry a label (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`). `components/AdLabel.tsx` reads it
on the first page load and every form sends it to `/api/leads`, with or without cookie consent, so it must stay in memory
only: no cookies, no browser storage. The notification email and `/admin/leads` show it as "Came from" (`lib/utm.ts`).
Values may only hold letters, numbers, `_`, `-` and `.`, up to 100 characters; others are dropped. New ads need no code change.

## Develop

```bash
npm install
npm run dev
```

## Security

- Admin pages and APIs are guarded by `proxy.ts`: server-side sessions (random token, only its hash stored, 7-day expiry, revoked on logout and on password reset) and a same-origin check on every state-changing request.
- Rate limits: login 5 per 15 min per IP and 20 per hour overall; password-reset emails 3 per hour per IP; contact form 5 per 10 min per IP.
- Article HTML is sanitized on save. Secrets live only in Vercel environment variables; modules that read them are marked `server-only`.
