# Screen 2 (applications.html) - JavaScript-disabled test

Method: headless Microsoft Edge with script execution disabled over the DevTools Protocol, page loaded from the folder (file://).

| Width | Applications visible | Detail blocks visible | Controls disabled | Notes visible | Continue link present |
|---|---|---|---|---|---|
| 360 px | 8 of 8 | 8 of 8 | 16 Shortlist/Reject buttons + search, filter, sort, Previous, Next, Export CSV | 9 | yes |
| 768 px | 8 of 8 | 8 of 8 | same | 9 | yes |
| 1280 px | 8 of 8 | 8 of 8 | same | 9 | yes |

Pagination text with JavaScript off: "Showing all 8 applications". The page is not an empty shell; all statuses, CVs, statements and reviewer notes are plain HTML.

Note on method: the "disabled" status of each control is set in the HTML, and the 9 notes are visible only because the script did not run. The JS-off screenshots are the evidence for the rest.

Not run: a manual disable-JavaScript step in the DevTools UI (Ctrl+Shift+P, Disable JavaScript). The scripted run above is the same condition.
