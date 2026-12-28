# Partner landing page handoff

> **Superseded (December 28, 2026).** These pages are live. For current phones, tags and behavior use the [partner sites map](partner-sites-implementation-map.md).

This handoff records the design and the preview state **before production promotion**. See the [production release record](top10-production-release.md) for the deployed version, verification, and outstanding external checks.

[Owner preview](https://vantage-top10-preview.vercel.app/top10) · [Local hot reload](http://127.0.0.1:3000/top10) · [Owner’s Miro board](https://miro.com/app/board/uXjVHJNbCY8=/)

## Shared page and hero

Edit [LandingPage.tsx](../apps/clients/src/components/LandingPage.tsx) to change section order for every landing route. Add new sections under [components/sections](../apps/clients/src/components/sections/). Keep route entry points thin. Policy pages have their own content, and the organic website is a separate deployment in `apps/main-site`.

The [shared hero](../apps/clients/src/components/sections/Hero.tsx) defaults to `overlay`. The headline, trust signals, and quote card sit over one continuous photograph. On phones the photo stays in view as the visitor scrolls to the form. The current default is the original photograph of the woman holding keys and hugging the man, `/hero_image_enhanced.png`. The owner’s final photo preference is open. To change the site-wide image, edit [SITE_IMAGES.hero](../apps/clients/src/content/images.ts).

The layout and photo can be overridden independently. This example restores the previous photo beside the quote card for a single route.

```tsx
<LandingPage
  source={PARTNERS.top10}
  testimonials={testimonials}
  heroLayout="split"
  images={{ hero: "/top10/home-arrival.webp" }}
/>
```

Use `heroLayout="overlay"` with the same image override for a full-width background. Both layouts use the same quote form and trust content. Cropping, brightness and overlay strength are adjustable through the props on `LandingPage`. The [landing stylesheet](../apps/clients/src/styles/landing.css) controls both layouts.

## Route-specific behavior

Phone numbers, partner marks and lead attribution come from [partners.ts](../apps/clients/src/content/partners.ts) and the [site defaults](../apps/clients/src/content/site.ts).

| Landing route | Displayed phone | Lead source |
| --- | --- | --- |
| `/` | (888) 477-9232 | `main_site` |
| `/top10` | (888) 724-0625 | `top10_leads` |
| `/tbm` | (888) 477-9232 | `tbm_leads` |
| `/tbm-primes` | (888) 477-9232 | `tbm_prime_leads` |

Use the current route’s phone for new call buttons and `#quote` for estimate links. Top 10 retains its production-host Invoca guard and its dedicated lead-posting behavior. Each route still supplies its own `sourceCompanySite`.

## Owner’s section order

| Board order | Status | Direction for the next session |
| --- | --- | --- |
| 1. Hero and trust | In preview | Approved headline and supporting line, four aligned trust signals, featured logos, larger phone and yellow quote button. The logo strip moves left to right. The new-customer offer below it opens the $750 phone offer. |
| 2. Testimonials | In preview | “Trusted to Move What Matters.” Six reviews in a static grid. |
| 3. What Sets Us Apart | To build | “Raising the Standard in Moving.” Check the handwritten CTA swap and use the route’s phone. [Miro reference](https://miro.com/app/board/uXjVHJNbCY8=/?moveToWidget=3458764692180906548) |
| 4. Nationwide pricing | In preview | Compact $1,998 starting-price banner, free quote button, booking bubble, and pricing disclaimer. |
| 5. More Reasons to Move With Vantage | To build | Military discounts, senior discounts and seasonal offers. Include “Check My Available Discounts” and the eligibility and availability fine print. [Miro reference](https://miro.com/app/board/uXjVHJNbCY8=/?moveToWidget=3458764692180460507) |
| 6. Moving services | In preview | “Whatever the Move, We've Got You Covered.” Image cards with the approved intro and no quote buttons. |
| 7. Three Steps. One Simple Move. | To build | Request Your Quote, Plan Your Move, Make Your Move. Include the route’s phone and “GET MY FREE QUOTE.” [Miro reference](https://miro.com/app/board/uXjVHJNbCY8=/?moveToWidget=3458764692181253978) |
| 8. Moving Questions? We’ve Got Answers. | To build | Eight FAQ topics cover cost, free estimates, packing and storage, interstate moves, booking timing, military and senior discounts, carrier licensing and insurance, and date changes. Confirm exact answers against owner copy. [Miro reference](https://miro.com/app/board/uXjVHJNbCY8=/?moveToWidget=3458764692181073757) |
| 9. Final estimate CTA | In preview | “Ready to Make Your Move?” followed by the large navy estimate headline on white, coordinator prompt, route phone and “GET MY FREE ESTIMATE.” |

The old truck-background planning section and “Vantage Support is Always a Call Away” were removed at the owner’s request. The owner-facing change ledger is at `D:\dev\vantage\outputs\Top10 Landing Page Change Ledger.docx`. Continue it as the owner reviews each new component.

## Verification and release

- The stable owner preview serves application commit `1f2671d`. Authenticated checks of the deployed HTML verified the overlay, original photo, route phone, six reviews, $1,998 price, and final estimate section on all five routes. [Pinned deployment](https://vantage-movers-clients-pkc42kywc-vantage-4d3db9ef.vercel.app/top10) · [Successful build and deployment](https://github.com/jbell-rusty-vantage/vantage-movers-clients/actions/runs/47170437224/attempts/2)
- Local Chrome checks at 320 and 1440 px covered all five routes, the overlay image and form, header fit, route phone links, the six reviews, the pricing headline, the offer dialog and return-to-quote focus. A temporary route override also verified the split layout with the alternate image at 390 and 1440 px. All deployed routes use the overlay.
- Each form advanced from pickup and destination ZIPs to the details step with simulated ZIP lookups. All eight existing quote API tests and the clients TypeScript check passed. A new live lead submission and downstream analytics delivery were outside this visual verification.
- For local hot reload, run `pnpm dev:clients` from the repo root with the isolated preview environment. The partner app uses port 3000. See [preview operations](cloud-site-variations.md) for environment and deployment details.
- Push changes to the preview branch. After the Clients Preview workflow succeeds, point the stable owner alias at its immutable deployment and verify the alias. Once the owner approves promotion, merge the reviewed source into `main` and let the production workflow build it with production settings.

## After UI approval — Top 10 implementation specification

Use the [Top 10 implementation specification](top10-implementation-spec.md) for attribution, Invoca, Granot, the offer, footer, policy, reviews and release checks. It supersedes the earlier proposal. A partner response is unnecessary, and an absent reference must allow the full form and Granot delivery workflow to proceed.
