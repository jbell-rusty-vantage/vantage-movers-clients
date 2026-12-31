# Top10 launch, December 3, 2026

Condensed from the implementation specification, design handoff and release record. The full texts are in Git: `git show aa7e3d2:docs/top10-implementation-spec.md`, and likewise `top10-production-release.md` and `landing-page-preview-handoff.md`. Current behavior: [partner sites map](../partner-sites-implementation-map.md).

**Changed since the launch:** `/getmovers` is retired. (888) 397-1005 is retired; Top10 uses (888) 724-0625. The offer is $500, not $750. There is no SMS checkbox. Page sections follow the Owner's template V2, not the Miro board order.

## Decisions that still hold

- A missing partner reference never blocks a quote or its Granot delivery.
- The browser submits once. The main server owns the Granot post, its 12-second timeout and the review of uncertain sends. A late answer can follow a successful delivery, so a timeout is not a failure.
- Phone numbers must work with Invoca blocked. Preview hosts never load its tag.
- Leaving a page with an Invoca tag loads a new document, so one partner's call tracking cannot touch another's number.
- The Cancellation Policy keeps its own line, (954) 839-6936.

## Releases

| Application commit | What |
| --- | --- |
| `85138d6` | Production before the redesign |
| `9742048` | New design on every landing page |
| `e6e9c9b` | Top10 specification, live on `vantagemoves.com` |

## Never confirmed

- A real call matched in both Invoca and RingCentral. Tests used a blocked vendor and a local stand-in.
- An approved agreement behind a five-day cancellation cutoff or automatic loss of the broker deposit. [49 CFR 375.505(h)](https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-375/subpart-E/section-375.505) gives the shipper three days to rescind the bill of lading; it says nothing about broker deposits. The live policy keeps the two apart.

The FMCSA record dated September 20, 2026 listed VANTAGE MOVERS LLC as an authorized household-goods broker, USDOT 4078939, MC-1551322.
