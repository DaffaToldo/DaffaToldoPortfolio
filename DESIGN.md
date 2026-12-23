# Design System & Direction: Daffa Toldo Portfolio

Reading this as: personal portfolio for hiring managers, design leads, and QA leads, in an ultra-minimal Swiss editorial single-column language with playful geometric motion moments, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Dials

- `Dial: ENERGY 2 / RHYTHM 3 / MOTION 2`
- **ENERGY 2**: Calm monochrome single-column editorial frame (`#FFFFFF` canvas, `#161616` ink, warm cream `#F7F5F0` media wells) punctuated by a short, expressive multi-color geometric preloader and letter-bounce greeting inspired by Beau Kelsey.
- **RHYTHM 3**: Every section changes composition to fit its material: typographic hero -> tabbed full-width case stack + multi-column exploration gallery -> split portrait/story + collapsible experience ledger + grouped skill tags + icon toolkit -> optional horizontal reference track -> warm-fade contact colophon.
- **MOTION 2**: Once-per-session SVG organic spill preloader (skippable), replayable per-letter greeting dance, single-pass scroll reveals, spring tab indicator, and subtle click particles. All non-essential motion stops under `prefers-reduced-motion: reduce`, with zero endless loops.

## Identity Motif & Focal Points

- **Identity motif**: Four tiny geometric primitives ( cobalt circle `#1677FF`, amber square `#E6A800`, emerald triangle `#248252`, coral cross `#E54D2E` ) representing Daffa's craft across product, brand, and QA. They appear only in the preloader, greeting replay, and optional pointer click burst, leaving the resting canvas disciplined and monochrome.
- **One deliberate accent**: Emerald `#248252` marks real availability in the hero and passing checks in QA test sheets (4.78:1 contrast on `#FFFFFF`).
- **One focal point per screen**: Hero centers weight on the 40px statement; Work centers weight on the `4:3` case cover; Project Detail centers weight on the title + artifact stage; Footer centers weight on the direct `mailto:` conversation link.

## Major Decisions (One-Line Reasons, R-31)

- **Color palette**: Monochrome `#FFFFFF` / `#161616` with warm cream `#F7F5F0` media wells lets multi-brand portfolio work (logistics blue, chartreuse NUMU, healthcare teal) sit side by side without clashing.
- **Single deliberate accent (`#248252`)**: Used solely to mark live availability and passing QA checks while passing both 3:1 non-text and 4.5:1 normal-text WCAG AA contrast on white (4.78:1).
- **Typography (`Geist` & `Geist Mono`)**: Requested by the owner to pair crisp geometric neo-grotesque headlines (`-0.04em` tracking) with tabular monospace test-case IDs (`TC-LGN-001`) in QA artifacts.
- **Single-column 720px layout**: Modeled on the owner's chosen reference (`hisyamfakhrudin.com`) so recruiters scan one clear reading spine from greeting to case studies to experience without competing sidebars.
- **Varied border-radius scale (`6px` / `10px` / `14px` / `20px` / `999px`)**: Distinguishes static skill tags (`6px`), tool tiles and segmented controls (`10px`), media stages (`14px`), section panels (`20px`), and primary action buttons (`999px`).
- **Selective elevation & glass**: Soft shadow and subtle translucency apply only to the floating sticky navbar (1 element) and active modal overlay so resting sections stay grounded on the page plane.
- **Selective directional arrows (`↓`, `↗`)**: `↓` marks the hero button that scrolls down to `#work`, and `↗` marks links that open an external destination or new PDF tab; internal toggles and buttons carry no decorative arrows.
- ** Editorial QA spec sheets instead of fake terminals**: QA project covers render structured specification sheets with real test IDs and CV metrics rather than decorative macOS terminal chrome.
- **Responsive tool icon grid**: Shows clean monochrome-to-color brand icons with hover tooltips on pointer devices, and reveals visible text captions automatically on touch screens (`hover: none`) so mobile readers never face hover-only UI.

## Verified Contrast Pairings (WCAG 2.2 AA)

- `#161616` on `#FFFFFF`: **18.10:1** (normal & large PASS)
- `#161616` on `#F5F5F5`: **16.60:1** (normal & large PASS)
- `#4A4A4A` on `#FFFFFF`: **8.86:1** (normal & large PASS)
- `#4A4A4A` on `#F5F5F5`: **8.13:1** (normal & large PASS)
- `#595959` on `#FFFFFF`: **7.00:1** (normal & large PASS)
- `#595959` on `#F5F5F5`: **6.42:1** (normal & large PASS)
- `#595959` on `#EEE9DF`: **5.79:1** (normal & large PASS)
- `#248252` on `#FFFFFF`: **4.78:1** (normal text & 3:1 non-text indicator PASS)
- `#1F6E45` on `#E8F5EE`: **5.55:1** (normal text PASS)
- `#767676` control border on `#FFFFFF`: **4.54:1** (3:1 WCAG 1.4.11 boundary PASS)
