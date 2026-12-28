# Top 10 production quote form · one end-to-end test

Run one quote through the public form at [vantagemoves.com/top10](https://vantagemoves.com/top10). The test passes when the visitor sees confirmation, Vantage captures exactly one matching Form Lead, Granot acknowledges one post for that lead, and the operator deletes the test lead from Vantage. The owner can ignore the matching Granot entry.

## Before submitting

Choose a unique reference such as `QA-TOP10-YYYYMMDD-HHMMSS`, replacing the date and time with the current UTC values. Give the owner that reference and the test name **Vantage QA Ignore** so they can recognize the entry. **This run texts the test phone.** The form has no consent checkbox and always sends `sms_consent: true`. Use a team-controlled test phone and inbox. Check that neither has been used on an earlier Top 10 lead, since a match on either can mark the new lead as a duplicate and skip Granot delivery.

## One browser submission

1. Open a private browser window and visit `https://vantagemoves.com/top10?ref_no=<your-reference>#quote`, replacing the placeholder. Open the browser’s Network panel and filter for `/api/quote`.
2. Enter pickup ZIP **10001** and destination ZIP **33101**. Let the ZIP lookups resolve, then select **Get Quote** to continue.
3. Pick a date about 30 days ahead and choose **2 Bedrooms**. Continue, enter first name **Vantage** and last name **QA Ignore**, then the test email and phone. Submit once and record the submission time and time zone.
4. Verify the browser lands on `/top10/thank-you` with **“Quote request received”**. Confirm the Network panel shows exactly one `POST /api/quote`, HTTP 200, and `leadCaptured: true` in the response. The website returns a capture flag. Use the next checks to obtain the lead ID and verify delivery.

## Trace the same lead through Vantage and Granot

1. In the authenticated production Vantage API, search with `POST /api/v1/form-leads/search` and body `{"ref_no":"<your-reference>","include_duplicates":true}`. Find exactly one exact-reference match and record its Vantage Form Lead ID. Read it with `GET /api/v1/form-leads/<id>`. Confirm the reference, `source_company: top10_leads`, both ZIPs, and `duplicate: false`. Check the browser request payload for `source_company_site: vantagemoves.com/top10` and `sms_consent: true`.
2. In the production **vantage-movers-server** logs, filter by that exact `leadId` and the submission time. Look for one `crm.form_lead.submit.started` and one `crm.form_lead.submit.completed`. Record the HTTP status and check the Granot response for acceptance. If acceptance is unclear, verify the matching reference in Granot or report delivery as unconfirmed. Leave the Granot entry for the owner to ignore.

If the browser times out, shows an error, or delivery is unclear, **stop after the first submission**. Search by the same reference and inspect the logs before drawing a conclusion. An ambiguous browser result can still leave a live lead. Clean up a uniquely identified test lead even if a check failed.

## Remove the Vantage test lead and report the result

Match the exact reference and lead ID to the run before deleting. Use the authorized production API to send `DELETE /api/v1/form-leads/<id>?cascade=false`. Repeat the exact-ID GET and confirm HTTP 404, then repeat the reference search with duplicates included and confirm zero exact matches. If the identity is ambiguous or deletion reports a booking conflict, leave the record in place and report the conflict for owner review.

Record the run in one line. Include the reference, submission time, Vantage lead ID, browser result, Granot acknowledgment or unresolved status, and cleanup result. Omit the phone number and email from the handoff receipt.

## Production receipts, December 3, 2026

- `QA-TOP10-20261203-204156` · 20:45:18 UTC · Vantage `6b11d4def06f1b726201f1ca` · one quote POST, HTTP 200, `leadCaptured: true`, visitor confirmation for 10001 → 33101 and 2 Bedrooms · one exact nonduplicate Top10 Form Lead · Granot HTTP 200, `81589347,0,OK,1,1` · deleted from Vantage at 20:58:23 UTC with cascading disabled (HTTP 204). Lookup by ID returned 404 and the reference search including duplicates returned zero exact matches.
- `QA-TOP10-20261203-204650` · 20:46:58 UTC · Vantage `6b11d54148d62dae07649802` · requested second run with SMS consent selected · one quote POST, HTTP 200, `leadCaptured: true`, visitor confirmation for 10001 → 33101 and 2 Bedrooms · one exact nonduplicate Top10 Form Lead · Granot HTTP 200, `81589357,0,OK,1,1` · recipient confirmed SMS delivery · deleted from Vantage at 20:58:26 UTC with cascading disabled (HTTP 204). Lookup by ID returned 404 and the reference search including duplicates returned zero exact matches.
