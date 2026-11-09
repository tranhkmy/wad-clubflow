# Campaign HTML and accessibility validation

Executed 2026-11-09: POST final index.html as text/html; charset=utf-8 to https://validator.w3.org/nu/?out=json. Actual response in campaign-validator-index.txt: version 26.11.9, messages empty. **0 errors, 0 warnings**. Repeated after Unicode fix, not inferred from source inspection. No validator screenshot claimed.

Node --check js/campaign.js: successful exit 0. Browser semantic checks: one h1, header/nav/main/aside/footer, sequential heading levels, all 21 form controls visibly labelled, no images requiring alt. DOM semantic checks are in campaign-accessibility.txt; manual DevTools Accessibility pane/screen reader testing remains pending.

Measured WCAG token-pair contrast ratios in campaign-accessibility.txt: primary button white/blue 5.17:1, body 17.74:1, muted 7.65:1, navigation 6.16:1, notice 9.52:1, error 7.60:1, success 6.81:1. These are programmatically calculated token pairs, not a claim of DevTools colour-picker inspection. Text minimum 16px. Tested standalone action/nav controls at least 44px high.
