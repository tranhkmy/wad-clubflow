# Campaign bug fixes

## BUG-001 - shell encoding damaged text
- Reproduction: open initial index.html and inspect the Event job description and punctuation; shell pipeline substituted question marks for Unicode characters.
- Caught by: actual screenshot visual inspection, after automated layout checks and W3C validation passed.
- Before: campaign-bug-001-before.png; screenshots/campaign-initial-1280.png (genuine initial implementation).
- Assistant corrective instruction (self-directed, not a human prompt): "Correct damaged punctuation with HTML entities and write the long Vietnamese title through ASCII Python Unicode escapes; recapture screenshots and repeat affected checks."
- Changed: index.html and js/campaign.js.
- After: campaign-bug-001-after.png and refreshed campaign screenshots; browser result log records retest.

## Test harness correction
The initial browser measurement expression had an extra closing parenthesis, causing Page.evaluate SyntaxError. Removed that parenthesis before rerunning checks. This was a harness failure, not a page failure. No PASS was recorded from the failed run.
