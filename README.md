# Adivi Gayathri — Professional portfolio

A complete Next.js App Router portfolio with TypeScript, React Server Components, Tailwind CSS, SCSS modules, Motion, Lucide, React Hook Form, Zod and next-themes. The visual design uses warm ivory, navy and lavender with a supplied portrait and locally hosted Manrope, Inter and JetBrains Mono fonts.

## Local development

Requires Node.js 20.9 or newer and npm. The lockfile records the tested dependency versions.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. To run the production build:

```sh
npm run build
npm start
```

## Routes

Home, About, Experience, Projects, the three individual project case studies, Contact, Resume, Privacy, a branded 404, generated Open Graph image, sitemap and robots.txt are included. The homepage provides the complete professional overview.

## Content and privacy

- `src/data/profile.ts`: identity, portrait, introduction, education, contact, social links and resume.
- `src/data/projects.ts`: project descriptions, stacks, conceptual architecture and optional verified links.
- `src/data/experience.ts`: role, responsibilities and the illustrative lifecycle.
- `src/data/skills.ts`: skills, filters and accurate project associations.
- `src/data/certifications.ts`: AWS certification and Cloud Quest achievement.
- `src/styles/base.css`: theme colors and shared visual tokens.

Only resume-supported facts are published. Project illustrations are conceptual diagrams, not product screenshots. Exact contributions, engineering challenges, screenshots, repository URLs and credential verification links remain absent until supplied and confirmed. Add them to the optional fields to show the corresponding sections or links.

The proposed personal philosophy is held behind `philosophy.approved: false`. Enable it only after Gayathri approves the copy. Phone display requires both `phone.enabled` and `phone.approvedForPublicDisplay` and a configured number. Keep the original resume and any private assets out of `public/`.

The public resume is `public/resume/gayathri-resume.pdf`. The private original remains in the workspace. The responsive HTML resume supports printing and acts as a mobile preview. Replace the public PDF only with a privacy-reviewed copy. `scripts/prepare-assets.mjs` optimizes the source portrait after dependency installation.

## Contact delivery

With no delivery credentials, Contact shows a working `mailto:` link and a copy-email action. It never reports a message as sent without confirmation from the provider. No database or admin panel is required.

Copy `.env.example` to `.env.local` and configure these values to enable delivery:

| Variable                    | Purpose                                                                                         |
| --------------------------- | ----------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | Actual HTTPS production origin, with no path. Enables correct canonical links and sitemap URLs. |
| `RESEND_API_KEY`            | Server-only Resend API key.                                                                     |
| `CONTACT_FROM_EMAIL`        | Sender on a domain verified with Resend.                                                        |
| `CONTACT_TO_EMAIL`          | Destination inbox.                                                                              |
| `UPSTASH_REDIS_REST_URL`    | Optional development / required production shared rate limiter endpoint.                        |
| `UPSTASH_REDIS_REST_TOKEN`  | Server-only Redis REST token.                                                                   |
| `CONTACT_RATE_LIMIT_SECRET` | Random 32+ character secret for hashing request identifiers. Required for production delivery.  |

The form uses matching client/server Zod validation, accessible inline errors, a honeypot, a minimum completion time, a bounded request body, same-origin checks, provider timeouts and five submissions per hour. Production delivery is enabled only with shared rate limiting; otherwise the page falls back to email. Local development can use the bounded in-memory limiter. No message contents enter Redis. Vercel platform-set request identifiers are used on Vercel; other hosts conservatively share one bucket until trusted proxy handling is configured. Rate-limit failures stop delivery safely. Do not expose any service credentials through `NEXT_PUBLIC_` variables.

Successful real delivery must be verified after configuring your own provider and sender domain. No external email is sent during the automated test suite.

## Validation

```sh
npm run lint
npm run typecheck
npm run format:check
npm run build
npm run test:e2e
npm audit
```

Playwright checks all routes, metadata, mobile overflow, project navigation, theme persistence, toolkit filters, interactive diagrams, keyboard navigation, email fallback, API validation, PDF download, 404 and automated WCAG checks. Windows uses installed Microsoft Edge by default. On other platforms run `npx playwright install chromium`; set `PLAYWRIGHT_CHANNEL` to override the browser channel. Tests start a production server when one is not already running. Build first. Run with contact credentials unset to exercise the documented default fallback.

Lighthouse 95+ scores are targets, not guarantees. Measure the production deployment with a cold cache on both desktop and mobile. Automated accessibility checks supplement manual keyboard, zoom, contrast and screen-reader review.

## Deploy to Vercel

1. Push this source to your own repository and import it into Vercel.
2. Select the Next.js framework preset. Use the repository root, `npm ci` and `npm run build`.
3. Use a supported Node.js version meeting the package engine requirement.
4. Set `NEXT_PUBLIC_SITE_URL` to your real HTTPS deployment or custom-domain origin before building. Add contact variables only if delivery is needed.
5. Deploy and verify the routes, optimized portrait, PDF download, social image, canonical URLs, robots.txt and sitemap.xml. Test delivery with an inbox you control when configured.
6. To connect a custom domain, add it in the Vercel project’s Domains settings and apply the exact DNS records Vercel provides. Wait for domain and TLS verification, update `NEXT_PUBLIC_SITE_URL`, then redeploy.

This project is prepared for Vercel; it does not require a Sites account, database or Cloudflare-specific runtime. Security headers are defined in `next.config.ts`. No analytics or advertising cookies are installed. Adjust the privacy text if you add new services.

## Project link verification

The original resume includes live links. Manakrishi and Prolance Network were reachable on 27 November 2026 and are enabled in the project configuration. KrishiUnnati could not be reached; its supplied URL remains in pendingLiveUrl and is hidden in the UI until verified. Website content does not import additional claims from the linked marketing pages.

## Verification record

See [VERIFICATION.md](VERIFICATION.md) for the completed checks, measured Lighthouse scores and configuration limits.
