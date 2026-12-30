# Orcacast website

Next.js App Router, React and TypeScript. The canonical host is https://www.orcacast.com.
The service catalog in `lib/services.ts` defines Video Clipping from US$150 for three clips, AI Video Ads from US$300 per ad and AI UGC from US$150 per video. Prices and scopes are proposed launch terms.

## Local preview

Use Node.js 22 or newer and run these commands in this directory.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open http://127.0.0.1:3000. Development previews the entire site with indexing disabled.
Use `STUDIO_PREVIEW=false npm run dev` to see the three-service layout without portfolio approvals.

```sh
npm test
npm run typecheck
npm run build
npm start
```

Tests mock the mail provider and cover the service catalog, offer data, sample approvals and media ranges. Building without release settings shows the three offers and returns 404 for unapproved sample URLs. Use a Node.js host with access to the bundled media files. Static export cannot run the inquiry or media handlers.

## Release settings

Set these on the server at both build and runtime. Rebuild after changing them since Next.js prerenders pages and social previews. Keep secrets out of the browser and version control.

| Variable | When to set it |
| --- | --- |
| `STUDIO_PREVIEW=true` | Only for a private staging build. This bypasses approval checks and serves the demo files. Restrict access at the host. Unset before a public build. |
| `APPROVED_SAMPLES=coffee,question,email,citrus,mug` | List only approved slugs. The first three are clipping demos, the last two are concept stills. Any subset works. |
| `TURNAROUND_CONFIRMED=true` | Show the three-business-day first-cut promise only for Video Clipping after a timed rehearsal. Confirm dates individually for other projects. |
| `STUDIO_FULL=true` | Switch the offer buttons to “Ask for the next opening” while the single active slot is taken. |
| `PERMANENT_REDIRECTS=true` | Switch 307 redirects to 308 after verifying destinations on staging. |
| `INQUIRIES_ENABLED=true` | Enable direct delivery only with a working Resend account, `RESEND_API_KEY` and verified sender in `INQUIRY_FROM`. |
| `TRUSTED_IP_HEADER` | Optional name of an IP header the hosting proxy always overwrites. Never trust a client-supplied value. |

## Before publication

1. Confirm the studio description, privacy practices and contact address. Keep the copy in the studio voice.
2. Run a rehearsal per service including generation, revision and export costs. Revisit the price or scope if the three-clip package takes over five hours.
3. Review the three original, scripted English demos. They use synthetic voices, still portraits, waveform graphics and timed captions. They illustrate editing choices but do not show real interview footage. Prefer owned or licensed interview footage for the live portfolio. Update `lib/samples.ts`, the disclosure in `components/Players.tsx` and the matching files under `media/` together. Replace the original intro and transcript with the corresponding source.
   The AI Video Ads and AI UGC concepts are stills with a shot plan and script respectively. Replace them with cleared video examples when available and change the renderer and required file checks together.
4. Keep a private rights register outside the public build. Record owner, written approval, exact assets, attribution, expiry and review date per slug. Review monthly. Revoke a withdrawn slug, rebuild, remove the assets and purge cached copies. Never put private footage, contracts or the strategy documents in `public/` or source control.
5. Verify delivery and replies at contact@orcacast.com. Without mail configuration the form opens a draft for the visitor to send. A plain email link is always available. With delivery enabled, test that each service is correctly preselected, its subject and brief arrive once and Reply-To is correct. Delete unused inquiries after 30 days in the inbox and check provider retention settings.
6. Review the staging site on a real phone. Check keyboard playback, captions, seeking, layout and the contact flow. Check `/services#clipping` lands at `/#services`, `/pricing` at `/#pricing`, `/use-cases` at `/#work`, `/contact` at `/#contact`, and `/about#contact` on the studio page.
7. Record the host and current deployment ID, obtain approval to publish, then repeat the checks on the public domain. For a mail problem, unset `INQUIRIES_ENABLED` and rebuild. For a broader issue, unset the preview and approval flags and rebuild the media-free site.

## Search and AI discovery

Each catalog entry has one canonical page under `/services/`. Edit prices and package scope in `lib/services.ts`, and buyer questions and illustrative scripts in `lib/content/servicePages.ts`. Home links, the sitemap, structured offers and the optional `/llms.txt` directory use the catalog. Keep all important facts in visible HTML.

The wildcard rule in `/robots.txt` allows public pages for Googlebot, Bingbot and OAI-SearchBot and excludes the contact API. Hosting previews use noindex independently of sample access. After deployment, check the six URLs in `/sitemap.xml` on the canonical host. Verify the domain in Google Search Console and Bing Webmaster Tools, submit the sitemap and inspect each service URL. Check that the host serves search crawlers the same content as visitors. Monitor impressions, clicks and qualified inquiries by service. A crawl, a search listing and a citation are separate outcomes.

## Operational notes

- `POST /api/inquiries` accepts JSON up to 16 KiB. It sends plain text, never fetches submitted links, and reports success only on provider acceptance. No analytics are installed.
- Rate limits and duplicate suppression are in memory for ten minutes per instance. The limit is six requests per trusted address or 60 shared without a trusted header. Provider idempotency also protects retries. Use shared limits at the host if running multiple instances.
- Test on a phone over a representative connection before launch. Target LCP below 2.5 seconds and CLS below 0.1.
