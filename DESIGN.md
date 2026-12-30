# Design System & Direction: Daffa Toldo Portfolio (Figma Design V.2)

Reading this as: personal portfolio for hiring managers, design leads, and QA leads, in an ultra-minimal Swiss editorial framed-spine language synced to Daffa's Figma Design V.2 (`node 2154:420`) with playful geometric motion moments and full Light/Dark theme support, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Dials

- `Dial: ENERGY 2 / RHYTHM 3 / MOTION 2`
- **ENERGY 2**: Calm 760px framed editorial sheet (`#FFFFFF` panels on `#F6F8FB` canvas in Light; `#0F1522` panels on `#080C14` canvas in Dark), `1px` crisp architectural borders, Daffa's circular halftone portrait, 2-state circular brand badges, and the Beau Kelsey geometric preloader.
- **RHYTHM 3**: Distinct multi-page and multi-section rhythm separated by 32px diagonal hatch joints:
  - `/`: Circular-avatar Hero + company badge stack -> 4-tab `My Works` (`Product Design`, `UI Exploration`, `Brand Identity`, `Quality Assurance`) with left-rail year timeline (`2022 - 2026`, `2024`, `2022`) or 2-column shot grid -> Italic-serif `From Co-Workers` carousel -> Display Contact CTA & minimal colophon.
  - `/work`: Dedicated full archive across all 4 discipline tabs with deep-linkable `?tab=` filter state and modal preview carousel.
  - `/about`: 5-slot photo/video bento collage + career narrative -> Active-color circular Work Experience accordion + Education & Bootcamp ledger -> Outlined Skill chips & 44px Tool icon tiles -> Coworker References carousel.
  - `/contact`: Display Contact intro with fan-out social badges & live Surabaya (WIB) time -> Validated direct-delivery inquiry form (FormSubmit AJAX) with pill topic selector, loading state, and inline sent/error feedback.
  - `/work/:slug`: Display title + hero frame + 4-column soft metadata bar + 2-column editorial `## Heading` sections + alternating 2-col/full-width gallery + `Other Projects` horizontal carousel.
- **MOTION 2**: Once-per-session SVG blob preloader, replayable per-letter greeting bounce, dual-layer Sun/Moon rotation-and-ray morph paired with 440ms theme surface crossfade, single-pass viewport scroll reveals, cursor spotlight on project covers, 3D reference card tilt, and subtle click particles. All non-essential motion stops under `prefers-reduced-motion: reduce`, and About videos provide an explicit play/pause toggle.

## Major Decisions (One-Line Reasons, R-31)

- **Framed 760px editorial spine (`#FFFFFF` on `#F6F8FB`, dark `#0F1522` on `#080C14`)**: Matches Figma V.2 frames (`2154:1439`, `2154:10043`, `2154:15237`) so every section reads like a continuous architectural sheet rather than disconnected floating cards.
- **32px diagonal hatch section joints (`Vector 282`, R-07)**: Separates flush editorial panels with a tactile drafting-paper rule instead of covering the page background in decorative grid wallpaper.
- **Light & Dark theme toggle with animated Sun/Moon morph (R-21, R-34)**: Implements the sun/moon control from Figma V.2 navbar (`2154:12793`) with persistent `localStorage` state, smooth 440ms surface transitions, and WCAG AA verified tokens in both modes.
- **Tactile primary buttons & active pills (`#1E2939 -> #101828` in Light, `#F8FAFC -> #E2E8F0` in Dark, R-01)**: Separates primary CTAs (`Resume`, active category pill, `View Resume`, `Send Message`) from flat `#FFFFFF` / `#0F1522` panels.
- **Directional `↗` action tiles on timeline cards, email CTA, and Dribbble links (R-08)**: Signals navigation into a dedicated case study, `/contact`, or external destination without placing decorative arrows on form submit or modal triggers.
- **Single deliberate availability accent (`#029855` dot + `#1D7A49` / `#34D399` status, R-09, R-19)**: Static 8px dot marks real hiring availability from `site.json` without decorative glow or endless pulsing loops.
- **Geist + Geist Mono + italic serif hierarchy (R-06)**: Differentiates `48px` display prompts, `20px` section headers, `16px` body copy, tabular year/date metadata, and `18px` italic serif coworker quotes (`Iowan Old Style` / `Georgia`).
- **Active-color circular company & education badges (`2154:9130`)**: Displays each employer and school mark in its full brand color inside a 48px circular frame matching Figma V.2 (`2154:10043`) for instant visual recognition.

## Verified Contrast Pairings (WCAG 2.2 AA)

### Light Mode
- `#030712` ink on `#FFFFFF` / `#F7F8FA`: **20.13:1 / 18.95:1** (PASS)
- `#4A5565` body on `#FFFFFF` / `#F7F8FA`: **7.56:1 / 7.11:1** (PASS)
- `#5A6475` muted on `#FFFFFF` / `#F7F8FA`: **5.98:1 / 5.62:1** (PASS)
- `#FFFFFF` button ink on `#1E2939`..`#101828`: **14.67:1 – 17.75:1** (PASS)
- `#1D7A49` accent text on `#FFFFFF`: **5.41:1** (PASS)
- `#737B8C` control border on `#FFFFFF`: **4.25:1** (3:1 WCAG 1.4.11 PASS)

### Dark Mode
- `#F3F5F8` ink on `#0F1522` / `#161F30`: **16.90:1 / 14.77:1** (PASS)
- `#B8C2D2` body on `#0F1522` / `#161F30`: **10.05:1 / 8.78:1** (PASS)
- `#96A3B8` muted on `#0F1522` / `#161F30`: **6.82:1 / 5.96:1** (PASS)
- `#0B0F19` button ink on `#E2E8F0`..`#F8FAFC`: **15.36:1 – 18.39:1** (PASS)
- `#34D399` accent on `#0F1522`: **9.53:1** (PASS)
- `#64738C` control border on `#0F1522`: **3.66:1** (3:1 WCAG 1.4.11 PASS)
