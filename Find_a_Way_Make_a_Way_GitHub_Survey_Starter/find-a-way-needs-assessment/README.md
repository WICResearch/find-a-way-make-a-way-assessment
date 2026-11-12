# Find a Way. Make a Way. — WV WIC Needs Assessment

A **draft** mobile-friendly, branching survey built from the November 2026 needs-assessment instrument. It includes the WV WIC and WV Department of Health logos supplied for this project.

## Important: approval before collecting responses

The page intentionally starts in **draft mode** (`COLLECTION_ENABLED=false`) and does not accept responses. Before public deployment, obtain WV WIC leadership, research/IRB determination as applicable, privacy/security, and branding approval. Replace the bracketed participant privacy notice and official contact information. This is a proposed research collection workflow, **not** an approved secure service.

## GitHub Pages

1. Create a repository, e.g. `find-a-way-make-a-way-assessment` under the appropriate approved organization.
2. Upload `index.html` and the `assets/` directory to the repository root. Keep `Code.gs` **out of the public repository** if you later add any secrets or sensitive configuration; it is included here as a template only.
3. Under **Settings → Pages**, select **Deploy from a branch**, `main`, `/ (root)`.
4. Preview the questionnaire and verify branches for current, former, never, and unsure respondents. Confirm that selecting multiple answers beyond a stated limit is blocked.

## Google Sheets / Apps Script backend

1. After approval, create a dedicated **restricted-access Google Sheet** in an agency-approved Google Workspace account. Do not use a personal Google account.
2. Open **Extensions → Apps Script**, replace the starter code with `Code.gs`, and save.
3. Deploy as a **Web app**. Choose execution/access settings only as authorized by agency information security. A public anonymous form usually requires a publicly reachable endpoint, which **must be reviewed** before enabling it.
4. Copy the `/exec` URL into `SCRIPT_URL` in `index.html`. Change `COLLECTION_ENABLED` to `true` **only after approval and testing**.
5. Test with dummy, non-identifying responses and confirm that a row is actually written to `Needs_Assessment_Responses`. Test missing and invalid submissions and review permissions.
6. Use restricted sheet sharing, retention policy, small-cell suppression for reporting, and periodic review of free-text responses for accidental identifying details.

## Known technical limitation

GitHub Pages and Apps Script live on different origins. This static site uses `fetch(..., mode:'no-cors')` to transmit data. The browser **cannot read the server response**, so a completed browser request does **not prove** the Sheet saved the row. The confirmation explicitly says this. Verify test rows in the Sheet and monitor Apps Script execution logs. For verified, participant-facing delivery receipts or high-assurance research data collection, use an agency-approved proxy or survey platform with a properly configured API rather than relying on `no-cors`.

## Survey design notes

- Current, former, and never-participant branches follow the source questionnaire. Uncertain status skips those branches.
- No personal identifiers are requested; **free-text may still contain identifying details** and needs safeguards.
- County is optional; avoid granular geographic reporting with small counts.
- Do not infer eligibility from survey responses.
- Recruitment should include paper/assisted formats, not only this website.
- A separate, approved WIC Connect referral workflow should not be linked to anonymous survey responses.
- Results from a convenience sample should not be presented as representative of all West Virginia families.
