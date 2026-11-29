# Screen 2 (applications.html) - responsive tests

Method: headless Microsoft Edge 157 driven over the DevTools Protocol, device emulation with mobile = true at 360, 768 and 1280 px. The driver script is kept outside the repository. The measurements are the ones the PA#2 rubric lists (page 4).

Run date: 2026-11-09 (local time of the test machine). Page file: applications.html, final version after the last edit.

## Pass 1 - JavaScript OFF (script execution disabled)

| Width | Full-page screenshot | Applications / details visible | List controls | "needs JavaScript" notes visible |
|---|---|---|---|---|
| 360 px | screenshots/applications-360.png | 8 / 8 | disabled | 9 of 9 |
| 768 px | screenshots/applications-768.png | 8 / 8 | disabled | 9 of 9 |
| 1280 px | screenshots/applications-1280.png | 8 / 8 | disabled | 9 of 9 |

The 9 notes are the 8 detail-block notes plus the list-controls note. Pagination text reads "Showing all 8 applications".

## Pass 2 - JavaScript ON, same widths

| Check (rubric) | 360 px | 768 px | 1280 px |
|---|---|---|---|
| document.documentElement.scrollWidth > clientWidth (must be false) | false (360 / 360) | false (768 / 768) | false (1280 / 1280) |
| documentElement.clientWidth equals width set (must match) | 360 | 768 | 1280 |
| Elements past the right edge outside the table wrapper (must be []) | [] | [] | [] |
| Standalone buttons and links shorter than 44 px | none | none | none |
| Smallest text size on the page | 16 px | 16 px | 16 px |
| viewport meta | width=device-width, initial-scale=1 | same | same |
| landmarks (header, nav, main, footer) | 1 each | 1 each | 1 each |

## Not run

- The DevTools "Accessibility" pane UI was not opened. The browser accessibility tree was read through the protocol at all three widths; results are in `checks/applications-accessibility.txt`.
- The DevTools colour picker was not used. Contrast was computed from the rendered colours; results are in `checks/applications-accessibility.txt`.
- The Edge run used device emulation, not the DevTools device toolbar UI. The numbers are the same ones the toolbar exposes.
