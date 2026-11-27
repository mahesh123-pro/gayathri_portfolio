# Verification record

27 November 2026. Tested against the local Next.js production build in Microsoft Edge.

## Build and user journeys

- Production build, ESLint, TypeScript and Prettier passed.
- All 32 Playwright checks passed across desktop and mobile.
- Automated WCAG 2.2 AA checks passed in light and dark mode on the home, contact and representative case-study page. These do not replace a screen-reader audit.
- Viewports 320px, 390px and 768px had no horizontal overflow.
- No browser JavaScript errors were observed.
- Wide-screen section indicators, clipboard copy, PDF download, private-original exclusion, OG image, robots.txt, sitemap endpoint and resume printing were verified separately.
- Public resume phone information was redacted from the PDF content, rather than covered with a visual overlay.
- Dependency audit: 0 known vulnerabilities across all installed dependencies.

## Lighthouse

Local production build; default mobile simulation and the desktop preset. Scores vary with machine load and deployment conditions.

| Category       | Mobile | Desktop |
| -------------- | ------ | ------- |
| Performance    | 80     | 100     |
| Accessibility  | 100    | 100     |
| Best practices | 100    | 100     |
| SEO            | 100    | 100     |

Mobile LCP: 1.1s. Mobile total blocking time: 867ms. The 95+ mobile performance target is not met in this run; remaining work is concentrated in JavaScript main-thread execution. Raw reports and screenshots are available in the ignored qa directory.

## Configuration and verification limits

- No real email was sent. Provider acceptance, rejection and rate-limit behavior were tested with isolated mocks; the visible site uses the functional email fallback. Real delivery requires a verified sender and credentials.
- NEXT_PUBLIC_SITE_URL is intentionally unset until the actual production origin is known. Canonical URLs and sitemap entries become available when it is configured at build time.
- Manakrishi and Prolance links were checked against the URLs in the supplied resume. KrishiUnnati could not be reached, so its button is hidden.
- No deployment or custom-domain change was performed. The source and deployment instructions are ready for Vercel.
