# Campaign JavaScript-disabled check

PASS in installed Microsoft Edge at 360, 768 and 1280: direct file load displays the prefilled campaign details, all three editable positions, instructions, action controls, recruitment overview and student preview. No dynamic rendering is needed. Save/Publish are visibly disabled; noscript text explains why. Preview Campaign is a working in-page anchor and was clicked with JavaScript disabled. Its original sample content remains visible. Raw results: campaign-browser-results.txt and campaign-accessibility.txt. Screenshots: screenshots/campaign-{360,768,1280}.png.

Integration limitation: review.html and interview.html do not yet exist; their correct relative links were inspected but end-to-end navigation is BLOCKED until teammate merge. No fake pages were created.
