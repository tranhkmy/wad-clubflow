# PA3 verification follow-up

Base commit: 5bf5e44. The checker was rerun on a fresh mock with the fixes included in this patch.

- `npm run build` and `npx vite preview` passed.
- The official checker passed 88/88 examples, with all 27 indexed endpoints represented and zero failure lines. The default checker compares HTTP statuses and JSON fields. Value-only differences are reported as notes.
- Chromium blocked network requests outside the preview origin. The normal-mode route audit on the base build made 63 direct visits across four accounts and public routes at 360, 768 and 1280 px. No page-level overflow or missing/duplicate h1 occurred. Interview detail returned 404 before confirmation and 200 for both Interviewers at all three widths after confirmation. A duplicate Content application redirected to A01.
- After the fixes, the same client build passed a Chromium smoke test in each mock mode. Campaign data rendered from the API in normal mode, returned after the simulated delay in slow mode, supplied a Retry control in error mode and returned an empty department list in empty mode. Applicant sign-in worked in all four modes. In normal mode, submitting a PDF application for Design opened the new A03 detail page.
- Creating and publishing a new campaign draft remains outside the current published-fixture workflow. The publication example verifies the unknown-campaign response.
