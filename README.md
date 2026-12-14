# Integrid Energy

Static site for commercial electricity brokerage in the Rio Grande Valley. It uses plain HTML, shared CSS and small, deferred scripts. Cloudflare Pages serves the repository root with no build command or runtime dependencies.

## Routes and leads

Use extensionless public URLs in links, metadata and the sitemap. Cloudflare Pages serves the corresponding HTML files and redirects legacy `.html` URLs. `_redirects` covers short aliases and `404.html` handles unmatched URLs. Keep the sitemap limited to canonical, indexable pages. Leave the confirmation and error pages crawlable so crawlers can read their noindex tags.

The quote form uses the existing Web3Forms configuration, with a standard HTML POST if JavaScript is unavailable. With JavaScript, the quote form carries over editable calculator values and places the request type, ZIP and any renewal month in the lead email subject. Visitors can email their latest bill from the confirmation page. Validate external delivery with a clearly labeled test and confirm it arrives in the Integrid Energy inbox before merging.

The site pushes `quote_click`, `calculator_quote_click`, `phone_click`, `email_click`, `bill_email_click` and `generate_lead` events to `window.dataLayer`. The lead event runs only after Web3Forms confirms a JavaScript submission. The lead event includes a calculator or direct source. The bill email event records clicks. No contact details enter the data layer. No analytics collector is bundled. Connect an approved existing tag container if reporting is needed.

For a local route and deployment preview, use Cloudflare Pages tooling to serve the repository root. The production branch is `main`.

## V3 validation

The baseline was `f7263ba`. The results below apply to `31918e4`, before the homepage calculator moved into the hero. Lighthouse 13.8.0 and Headless Chrome 159 measured the homepage using the mobile and desktop presets against separate local servers. Values are medians of three runs per build and profile. The local server mimicked Cloudflare Pages routing and served uncompressed responses. These are lab measurements. Production timings depend on Cloudflare and the visitor’s device and network.

| Metric | Mobile before → after | Desktop before → after |
| --- | ---: | ---: |
| Downloaded bytes | 2,618,542 → 621,142 | 2,618,542 → 621,142 |
| Largest Contentful Paint | 761 → 753 ms | 209 → 204 ms |
| Total Blocking Time | 10 → 0 ms | 0 → 0 ms |
| Cumulative Layout Shift | 0 → 0 | 0 → 0 |
| Performance score | 100 → 100 | 100 → 100 |
| Accessibility score | 96 → 100 | 95 → 100 |
| SEO score | 100 → 100 | 100 → 100 |

The homepage transferred 76% fewer bytes. Desktop median LCP was 209 ms before and 204 ms after. SEO score stayed at the ceiling. The canonical, sitemap and soft-404 findings came from direct HTTP checks and source inspection.

Production returned 308 for existing `.html` URLs, 200 for both apex and www, and a homepage HTTP 200 for an unknown route. The branch aligns canonicals and sitemap entries with clean URLs and adds a top-level 404 page. The source robots.txt already points to the correct sitemap. Cloudflare adds its own crawler directives in production.

Browser checks covered 16 indexable pages, the confirmation page and 404 page at 375 px and 1440 px, plus 38 internal links. Axe found no violations in those checks. Keyboard skip navigation, calculator edge cases, form validation, mocked provider success and failure, the native POST, and the single lead event passed in Chrome.

## Before merge

- Verify the branch preview on Cloudflare Pages, including legacy redirects, missing-page status and canonical metadata. The local test server models those behaviors.
- Set the www-to-apex redirect in the Cloudflare zone and verify path and query preservation. The www hostname currently serves duplicate HTTP 200 responses. Canonicals point to the apex.
- Verify Web3Forms delivery to the real inbox with a labeled test. Local browser checks intercept provider requests and cannot establish deliverability.
- Connect the existing analytics container if one is available and verify the events in its debug view. Field performance, indexing changes, conversion volume and lead attribution require production data.
