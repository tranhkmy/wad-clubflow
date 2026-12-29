# ClubFlow UI Guidelines

**Warm, playful minimalism** gives ClubFlow a welcoming feel. Public pages use generous space, bold headings and geometric illustrations with strong outlines. The workspace uses the same palette in a compact layout with clear labels and grouped actions.

## Typography

Use **DM Sans** throughout, with a sans-serif fallback. Use sentence case for headings, labels and buttons.

| Element | Font size | Weight | Line height |
| --- | --- | --- | --- |
| Hero heading | 64 px desktop, 40 px mobile | 700 | 1.1 |
| Section heading | 48 px desktop, 32 px mobile | 700 | 1.2 |
| Workspace title | 28 px | 700 | 36 px |
| Body copy | 16 px | 400 | 24 px |
| Field label | 14 px | 600 | 20 px |
| Supporting text | 14 px | 400 | 21 px |
| Button label | 15 px default, 13 px compact | 600 | 1.4 |

## Color palette

| Use | Colors |
| --- | --- |
| Text | Primary `#2D2C2B`, secondary `#63605D` |
| Surfaces | Canvas `#F9F4F2`, cards `#FFFFFF`, borders `#D8D1CA` |
| Brand | Logo and avatar `#FF8A3D`, progress fill `#FFB47E` |
| Interaction | Selected navigation `#FFE8D6`, hover `#FFF3EA`, keyboard focus `#0061EF` |
| Feedback | Success `#25613F`, error `#9A2929` |
| Illustrations | Peach `#FFDBBF`, lilac `#E5D9F2`, yellow `#FFCE00` |

## Layout and spacing

Use an 8 px spacing scale. Leave 8 px between icons and labels, 16 px between related controls and 24–32 px between groups. On narrow screens, stack controls in reading order and keep each action close to its content.

## Core components

| Component | Specification |
| --- | --- |
| Cards | White fill, 1 px border and subtle shadow. Use a 24 px radius on public pages. Workspace cards use a 14 px radius and 20 px padding. |
| Buttons | Minimum height of 44 px, 10 px vertical and 20 px horizontal padding, 6 px radius. Compact buttons use a 32 px minimum height and 6 px by 16 px padding. |
| Button variants | Use dark ink with white text for primary actions, a white fill with a thin outline for secondary actions and red text for destructive actions. |
| Inputs and selects | Align with 44 px buttons. Use a 6 px radius, a visible label above and hints or errors below. |
| Status pills | Use fully rounded ends and a short text label. Keep pipeline counts neutral with 12 px medium text and 5 px by 10 px padding. Use green for Pass and red for Fail. |
| Progress bars | Use a single soft orange fill on a pale track. Display the value beside the label. |
| Notifications | Show successful saves in a small bottom-right toast for about three seconds. Keep warnings and read-only notices visible near the affected controls. |

Give keyboard focus a 2 px blue outline with a 2 px offset. Pair status colors with text so every state remains clear without color.
