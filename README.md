# Find a Way. Make a Way. — WV WIC Access & Participation Needs Assessment

Version 2.0 is the 12-question assessment for the rural access research initiative. The existing GitHub Pages project remains a **preview** until it is approved and connected to the response spreadsheet.

## What's included

- `index.html`: mobile-first survey; all 55 West Virginia counties; optional questions; participation-aware wording and Q9 branching.
- `Code.gs`: Google Apps Script template; validates responses, filters hidden branches, synchronizes response fields with the survey, prevents spreadsheet formula injection, and avoids duplicate writes on a retried response ID.
- `assets/`: existing WIC and WV Department of Health branding.

## Set up the response sheet

Use a dedicated, agency-approved Google Workspace sheet; keep its sharing restricted to authorized researchers. Never put the Sheet URL or ID, private responses, credentials, or access tokens in GitHub.

1. Open the intended Google Sheet. Choose **Extensions → Apps Script**.
2. Replace the placeholder contents of `Code.gs` with the contents of this repository's [Code.gs](Code.gs). Save.
3. In the function dropdown, select `setupAssessment` and click **Run**. Authorize access using the agency-approved account. This sets up the sheet without erasing any other tabs. It creates:
   - `Responses_v2` — live responses, one row per submitted survey.
   - `Test_Responses_v2` — fictional tests, kept separate from live responses.
   - `Survey_Data_Dictionary_v2` — column definitions and coding.
4. Select `testAssessment` and click **Run**. Verify a single fictional row appears in `Test_Responses_v2` and the live tab remains empty. This tests the server save and duplicate retry handling, but not the web deployment.
5. If agency IT allows an externally reachable test deployment, run `enableTestCollection` and choose **Deploy → New deployment → Web app**. Execute as the authorized spreadsheet owner/script deployer; use only access settings allowed by the agency. Anonymous public participants need an endpoint accessible without signing in. A domain-only deployment will not support those participants. Do not broaden access without authorization.
6. Copy the deployed URL ending in `/exec`. In `index.html`, set `SCRIPT_URL` to that URL and `COLLECTION_MODE` to `"test"`. Commit the changes. The public preview will display an explicit test-only warning; use fictional answers only.
7. On GitHub Pages, test as a current, former and never participant, including skipped questions, other text, and a mobile device. Check each submission's receipt and the corresponding row in the test tab. Confirm the live tab received no test responses.
8. Before opening collection, obtain WV WIC leadership, applicable research/IRB determination, privacy/security and communications approval; have the agency approve the participant notice and official contact information. Only then run `enableLiveCollection` in Apps Script and change the website mode to `"live"`. Test the deployment in coordination with the agency; do not use real participant details for testing. If collection needs to halt, run `disableCollection` and set the website to `"preview"`.

## Response behavior and analysis

The script writes 79 columns: submission ID, server timestamp (UTC), survey version, consent, question-level answers, optional Other text, and 1/0/blank indicators for every multi-select option. Use the dictionary to distinguish skipped, not applicable, and prefer-not-to-answer responses. Question 9 is only shown to current or former participants. Questions keep their fixed instrument numbers even where branching skips one.

The form sends a standard top-level POST to the Apps Script deployment. The Apps Script response page displays success only after a successful sheet write (or an already-recorded identical submission ID). No CORS-opaque fetch success is used. End-to-end deployment testing is still required because Google Workspace policies can affect access and redirects.

No name, phone number, email, street address or participant ID is requested. Free text may nevertheless contain identifying information: review it before reporting, apply access restrictions and approved retention, and suppress small cells when publishing geographic or subgroup summaries. Do not match the survey with the separate WIC Connect referrals. The public endpoint is not a general-purpose secure research platform and may receive automated or malicious submissions; agency IT should assess appropriate anti-abuse measures before participant collection. The instrument is proposed and has not been formally validated.

## GitHub Pages

This repository already contains the site files. In **Settings → Pages**, verify the publishing source points to the root of the main branch. Keep the site in preview while approvals are outstanding. The website does not store answers in local storage.
