# ClubFlow public design system

Inspected December 15, 2026 (Asia/Saigon). Primary reference: https://www.headspace.com/. Measured the live rendered homepage in headless Microsoft Edge with Playwright at 1440×1000 and 390×844, including DOM, computed styles, loaded font faces, media queries and a hovered navigation CTA. Headspace can change its site; these measurements describe this session, not a permanent upstream specification.

## Reference measurements

| Element | Observed Headspace value | ClubFlow implementation |
| --- | --- | --- |
| Typeface | `Headspace Apercu`, sans-serif; 400 and 700 | Bundled DM Sans variable, 400/600/700/750 |
| Desktop header | 80px high; white; 48px horizontal inset | Same height/inset, three primary links |
| Mobile header | 64px high; 24px horizontal inset | Same, disclosure navigation and separate action |
| Navigation type | 16px/18.4px, weight 400 | 16px/1.15, weight 400 |
| Main hero heading | 52px/57.2px, weight 700, −1.56px tracking | ClubFlow two-line headline uses reference's larger 64px section-heading scale, 1 line-height, −0.03em |
| Large section heading | 64px/64px, weight 700, −1.92px tracking | 32/40/48/56/64px hierarchy, −0.03em |
| Mobile hero heading | 36px/36px, −1.08px tracking | 40px/40px for the different ClubFlow headline; section headings 32px |
| Body | 16px, weight 400 | 16px/1.5 for longer recruitment copy; lead 20px/1.5, 18px mobile |
| Header CTA | Blue `#0061ef`; white 14px bold; 48px height; 24px horizontal padding; 32px radius | Same |
| Hero CTA | Charcoal `#2d2c2b`; white 16px bold; 48px height; 32px radius | Same; 24px horizontal padding with directional arrow |
| CTA hover | Blue `#0047eb`, no transform | Same blue hover; charcoal hover `#44423f`; subtle 0.97 press scale |
| CTA transition | 150ms, cubic-bezier(0.32, 0.94, 0.6, 1) | Same duration/easing |
| Ink / muted / surface | `#2d2c2b` / `#63605d` / `#f9f4f2` | Same |
| Input example | White, 58px tall, 8px radius, 16px text | Same height/radius/type, persistent label above field |
| Responsive CSS | Observed 48rem, 64rem and 90rem minimum widths among site media rules | Same principal boundaries |
| Desktop content | 1344px available at 1440px viewport | 1344px maximum, 48px inset (24px mobile) |

The exact computed measurements collected by the second inspection are retained in [reference-values.json](checks/pa6/public-website/reference-values.json). Reference screenshots stay in ignored local scratch space; no Headspace artwork, logo, proprietary font or source stylesheet is shipped.

## Font and asset provenance

Apercu is the site's custom commercial font. A redistribution license was not supplied, so it is not copied. DM Sans is the chosen available alternative for its geometric construction, open counters, double-storey lowercase forms and broad weight range. It is a substitution, not an exact metrics match. The variable font and SIL Open Font License are bundled at `client/public/fonts/`, downloaded from Google Fonts' `ofl/dmsans` directory (https://github.com/google/fonts/tree/main/ofl/dmsans). It loads locally with `font-display: swap`; no external font service or runtime network dependency is required.

`FlowIllustration.jsx` is original ClubFlow SVG artwork: an orange arch, a lavender flower, a blue rounded character and a yellow circle, with original journey illustrations. The wordmark uses an original three-stroke orange mark. The About text expresses a proposed club identity without inventing founders, dates, membership numbers or testimonials. Department introductions and recruitment content come from the published campaign.

## Tokens and components

`client/src/styles/public.css` owns `.cf-public` design tokens: measured ink, muted, cream, blue/hover and white; ClubFlow accent yellow `#ffce00`, orange `#ff8a3d`, peach `#ffdbbf`, lilac `#e5d9f2`; accessible green/error status colors; 8/16/24/32/48/64/96/128px spacing; field/card/button radii 8/24/32px; border and modal shadow; font sizes; tracking; transition/reveal/float durations and easing. Breakpoints are documented with the tokens and repeated literally in CSS media rules because native CSS custom properties cannot provide media-query thresholds.

The peach/lilac blocks and SVG composition are original adaptations of the reference's flat-color and organic-shape language. They are not claimed as sampled Headspace colors. No gradients, image shadows, dashboard mockups, testimonial claims or ornamental data cards are introduced.

`components/public/Ui.jsx` provides Button (primary, blue, outline, text), IconButton, Input, Textarea, Select, Accordion, Card, Dialog, Section, Container, Typography and StatusIndicator. Reference-inspected buttons/inputs are matched directly; native disclosure, select and modal behavior supplies accessibility where the homepage does not expose an equivalent inspectable component. These are ClubFlow adaptations, not asserted exact measurements of unseen Headspace dialogs or selects. PublicLayout supplies Navbar, MobileNavigation and Footer. The sign-in form consumes the same field/button primitives. Workspaces retain their existing styles and functionality.

## Composition, interaction and motion

The three pages share navigation, footer, tokens and layouts. Home uses centered expressive type and original large artwork, followed by an open introduction, a three-step color block, live recruitment and a yellow closing section. Recruitment uses readable editorial rows, native requirement disclosures, exact server availability and one Apply action per role. About alternates a lilac introduction, story, yellow values, community and live departments.

Buttons use the measured 150ms transition. Illustration groups move by 8px and 1 degree over 6–8 seconds. Content reveals once with IntersectionObserver over 650ms. Reveals remain visible if the observer is unavailable; reduced-motion users receive static artwork, immediate reveals and no transitions. There is no parallax or animation library. Background color transitions are limited to interactive controls; scroll sections use flat colors to avoid continuous repainting.

Mobile navigation is a disclosure, not a modal: native tab order, `aria-expanded`, hidden links removed from keyboard access, Escape closes and restores focus. Route changes close it, reset scroll and focus main; large-screen resize also closes it. Active links have `aria-current`. Visible focus rings, persistent input labels, associated errors, error/loading announcements and native dialog focus/Escape behavior are retained.

## Verification and fidelity limits

Compared local desktop and mobile screenshots against the reference's header heights, insets, charcoal/blue rounded actions, neutral ground, typography rhythm and simple artwork. Refined the public menu to reset on every route and expanded the SVG viewBox so the original journey star remains complete. The result adapts the reference to ClubFlow's different content and three-link scope; it does not reproduce Headspace's commercial navigation, product imagery, cookie UI or subscription widgets.

See [local verification](checks/pa6/public-website/review.md) for the exact automated checks, synthetic versus real API coverage and remaining manual review limits. This is a local implementation with no new release or submission claim.
