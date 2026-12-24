# Design System & Direction: Daffa Toldo Portfolio (Figma Sync)

Reading this as: personal portfolio for hiring managers, design leads, and QA leads, in an ultra-minimal Swiss editorial single-column language synced to Daffa's Figma design with playful geometric motion moments, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Dials

- `Dial: ENERGY 2 / RHYTHM 3 / MOTION 2`
- **ENERGY 2**: Calm monochrome single-column editorial frame (`#FFFFFF` panels, `#DFE1E5` crisp borders, `#F7F8FA` soft inner surfaces, `#030712` deep slate-ink) paired with Daffa's halftone B&W portrait, 2-state brand badges, and the Beau Kelsey geometric preloader.
- **RHYTHM 3**: Distinct multi-page and multi-section rhythm:
  - `/`: Hero statement -> Tabbed Selected Work (`Product`, `Brand Identity`, `Quality Assurance`) + 3-column UI Explorations with multi-slide modal carousel -> Contact CTA panel & minimal colophon.
  - `/about`: Full-width halftone portrait + narrative -> 2-state logo Work Experience accordion -> Education & Bootcamp ledger -> Grouped Skills & Discipline-grouped Tool icons -> Italic-serif Coworker References carousel.
  - `/contact`: Direct channels + live Jakarta (WIB) availability panel -> Interactive validated inquiry composer with mailto + clipboard fallback.
- **MOTION 2**: Preserves the approved choreography: once-per-session SVG blob preloader, replayable per-letter greeting bounce, single-pass viewport scroll reveals, spring tab pill, cursor spotlight, 3D reference card tilt, and subtle click particles. All non-essential motion stops under `prefers-reduced-motion: reduce`.

## Major Decisions (One-Line Reasons, R-31)

- **Color palette (`#FFFFFF` / `#F7F8FA` / `#030712` / `#4A5565` / `#5A6475`)**: Pulled from Daffa's Figma file (`#030712` ink, `#4A5565` body, `#F7F8FA` surfaces, `#DFE1E5` borders) with muted grey darkened from `#7E7E7E` to `#5A6475` so 12px captions pass WCAG AA (`5.62:1` on `#F7F8FA`).
- **Tactile dark-slate primary buttons (`#1E2939 -> #101828`, `12px` radius)**: Matches Figma node `2112:5466` to give primary actions (`Resume`, `View My Work`, `View Resume`, `Send message`) clear weight against flat `#F7F8FA` surfaces.
- **Single deliberate resting accent (`#22804F`)**: Marks live work availability and confirmed copy states (`4.92:1` contrast on `#FFFFFF`).
- **5-tier typographic hierarchy (`Geist`, `Geist Mono`, italic serif quotes)**: Separates `44px` display H1s, `22px` panel H2s, `19px` project H3s, `15.5px` body copy, `12px` `Geist Mono` eyebrows/metadata, and `18px` italic serif coworker quotes (`Iowan Old Style` / `Georgia`) so headings and cards never flatten to the same size.
- **760px single-column architecture (`40px` desktop panel padding)**: Matches Figma frames `2112:2081` and `2112:7991` for a focused reading spine across Home, About, Contact, and Project Detail views.
- **2-state custom logos (`State=Off` monochrome -> `State=On` brand color)**: Exported from Figma component set `2111:1305` so collapsed work/education rows stay quiet until hovered or expanded.
- **Multi-slide UI Exploration modal carousel**: Extends Figma frame `2112:5941` with in-modal slide navigation (`←`/`→`, dots, counter, keyboard arrows, swipe) driven by a repeatable `images` list in Sveltia CMS.

## Verified Contrast Pairings (WCAG 2.2 AA)

- `#030712` on `#FFFFFF`: **20.13:1** (PASS)
- `#030712` on `#F7F8FA`: **18.95:1** (PASS)
- `#4A5565` on `#FFFFFF`: **7.56:1** (PASS)
- `#4A5565` on `#F7F8FA`: **7.11:1** (PASS)
- `#5A6475` on `#FFFFFF`: **5.98:1** (PASS)
- `#5A6475` on `#F7F8FA`: **5.62:1** (PASS)
- `#FFFFFF` on `#1E2939` / `#101828`: **14.67:1 – 17.75:1** (PASS)
- `#22804F` on `#FFFFFF`: **4.92:1** (normal text & 3:1 non-text PASS)
- `#737B8C` control border on `#FFFFFF`: **4.25:1** (3:1 WCAG 1.4.11 boundary PASS)
