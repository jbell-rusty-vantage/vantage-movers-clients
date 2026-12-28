# Partner landing page production release · December 3, 2026

> **Historical release record.** `/getmovers` has since been retired. Current behavior: [partner sites map](partner-sites-implementation-map.md).

The shared landing page serves `/`, `/top10`, `/tbm`, `/tbm-primes` and `/getmovers` on the partner app's production host. Top 10 retains its own phone, lead source and campaign behavior. [Production landing page](https://vantagemoves.com/top10) · [Implementation specification](top10-implementation-spec.md)

| Release | Application commit | Evidence |
| --- | --- | --- |
| Previous production | `85138d6` | Source rollback point before the UI promotion |
| Approved UI on all five landing routes | `9742048` | [Production build](https://github.com/jbell-rusty-vantage/vantage-movers-clients/actions/runs/47185128266) · [UI-only deployment](https://vantage-movers-clients-gluzg32qv-vantage-4d3db9ef.vercel.app/top10) |
| Top 10 specification on the preview branch | `e6e9c9b` | [Preview build](https://github.com/jbell-rusty-vantage/vantage-movers-clients/actions/runs/47186693415) · [Immutable preview](https://vantage-movers-clients-apbxnm32z-vantage-4d3db9ef.vercel.app/top10) · [Owner alias](https://vantage-top10-preview.vercel.app/top10) |
| Top 10 specification rebuilt on main | `e6e9c9b` | [Production build](https://github.com/jbell-rusty-vantage/vantage-movers-clients/actions/runs/47187444099) · [Immutable production deployment](https://vantage-movers-clients-a1g5nm6rn-vantage-4d3db9ef.vercel.app/top10) |

## Lead capture and delivery

Two synthetic submissions to the deployed preview site's `/api/quote` returned `leadCaptured: true`. The authenticated preview API identified `testvantagemovers_sitepreview`. Exact-ID reads and creation records confirmed the following results. Both carried `top10_leads`, `vantagemoves.com/top10` and the request to post to Granot. The isolated preview recorded CRM as `skipped` and messaging as `not_requested`.

| Synthetic case | Lead ID suffix | SMS consent | Partner reference |
| --- | --- | --- | --- |
| Fresh visitor | `21edc7` | false | Omitted from request. API readback displayed its missing-value placeholder. |
| Tagged visitor | `21edd1` | true | Exact submitted reference retained, including its `QA-002-` prefix |

Seven server tests passed against the release source at `4b1b1a41`, including the loopback Mongo replica and simulated gateway. A Top 10 submission without a partner reference received a successful simulated Granot receipt. A separate simulated gateway timeout lasted 12 seconds, issued one request and returned a review decision with automatic retry disabled.

## Browser and build checks

- Clients TypeScript, optimized build with isolated preview settings, 22 Vitest cases and five offer browser tests passed. App lint reported two existing warnings in the logo and quote form.
- Chrome verified reference capture on arrival, return through the cancellation page, client-side query changes, a fresh session, malformed or inaccessible storage, other-partner isolation, both consent choices and a visible intake error on failed submission.
- The deployed preview passed Top 10 checks at 320, 390 and 1440 px and all five routes at 390 px. The FAQ opened and closed with the keyboard, the offer restored focus, and sales numbers matched their dial targets. The final disclosure appeared once. Top 10 issued zero Invoca requests in preview.
- Verified the supplied BBB image checksum, six testimonials, official FMCSA redirect destinations, policy phone and email, and keyboard and JavaScript-disabled footer navigation.
- After the final rebuild, Vercel resolved `vantagemoves.com` to the Ready production deployment for `e6e9c9b`. Public reads verified the common sections, broker identifiers and correct sales phone on all five routes, the Top 10-only BBB link, both policy contact blocks and both official PDF redirects.
- On the final public Top 10 page at 390 and 1440 px, the loader requested tag `1666/0059077809` once per document. Seven displayed sales numbers matched their dial targets with Invoca blocked and with a local vendor test double, including the late-opened offer. The fallback was (888) 724-0625. Full navigation to the policy page cleared the loader. All synthetic submissions took place in isolated environments.

## Outstanding external verification

- Live call attribution still needs a real call matched in Invoca and RingCentral. The blocked-vendor and test-double checks cover website behavior only.
- Vercel's project configuration records Web Analytics as disabled. Its script returned HTTP 404 on the preview and production hosts. Phone-click events remain wired in the app. Dashboard collection is unverified.
- No approved customer agreement supporting a blanket five-day cutoff or unconditional broker-deposit forfeiture was located. The cancellation page distinguishes the three-day bill-of-lading right from the broker's agreement and directs customers to support. The returned SAFER snapshot, dated September 20, 2026, identified VANTAGE MOVERS LLC as an authorized household-goods broker under USDOT 4078939 and MC-1551322. [Bill-of-lading regulation](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-375/subpart-E/section-375.505) · [Broker disclosure regulation](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-371/subpart-B/section-371.117) · [FMCSA company snapshot](https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=4078939)
