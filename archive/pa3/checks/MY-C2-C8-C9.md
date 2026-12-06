# My integration verification — main d02b0aa

- Vite production build passed with the pre-existing React Router module-directive warnings.
- Chromium preview passed public campaign loading, sign-in from protected Apply, automatic return to the existing A01 application and Applicant notifications empty state.
- Chromium preview passed browser Back from protected sign-in, draft and assignment editor without page overflow at 360/768/1280 px, and CSV filename, headers and A01/A02 rows.
- Full course checker: 12/43 examples passed, 31 failed. The mock covers a subset and uses separate fixture clock scenarios.
- The previous scheduling walkthrough covered generate, overlap, resolve, save and confirm. The additional browser run here exercised generation/editor/CSV. Team write handlers, interviewer flow, CV and result publication, and final rubric verification remain open.

Start the mock from the repo root with `MOCK_NOW=2026-11-29T09:00:00+07:00 node mock/server.mjs`. From `client/`, run `npm ci`, `npm run build` and `npm run preview`. Use the demo accounts listed in FRONTEND.md.
