# Page Topology — stateofaidesign.com

## Overview
- **Title:** AI in Design Report 2026
- **Platform:** Framer
- **Total Height:** ~11,134px
- **Viewport Width:** 1440px (design base, renders at up to 1905px)
- **Scroll Library:** None detected (native browser scroll)
- **Page background:** rgb(255, 255, 255)

## Section Map (top to bottom)

| # | Name | Framer Name | Bg Color | Start (px) | Height (px) | Interaction |
|---|------|-------------|----------|-----------|-------------|-------------|
| 1 | **Navbar** | Nav Container | transparent | 0 (fixed) | 56 | static + fixed |
| 2 | **Hero** | DSK 5 | white | 0 | 889 | static |
| 3 | **Partners Bar** | Partners | white | 889 | 398 | static |
| 4 | **Inflection Point** | preface-target | yellow (hidden) | 1275 | 794 | scroll-reveal |
| 5 | **About Description** | — | white | ~2069 | ~817 | static |
| 6 | **Katie Dill Quote** | outer | black+sage | 3838 | 615 | static |
| 7 | **Tools Chapter** | Desktop | orange | 4453 | 889 | static |
| 8 | **Craft Chapter** | Desktop | lavender | 5342 | 889 | static |
| 9 | **Teams Chapter** | Desktop | sage | 6231 | 889 | static |
| 10 | **Case Studies Carousel** | — | white | ~7120 | ~1200 | click/scroll carousel |
| 11 | **Coming Soon Video** | — | white | ~8320 | ~987 | static (video embed) |
| 12 | **Email Signup** | — | black | ~9307 | ~530 | form interaction |
| 13 | **Methodology Stats** | — | black | ~9837 | ~560 | static |
| 14 | **Footer** | Desktop | black | ~10397 | ~737 | static |

## Layout Architecture
- All sections are full-width (100vw)
- Content max-width varies: ~1200px centered for text, full-width for colored sections
- Two-column layout used in Chapter sections (image left, text right) and Quote section
- The nav is `position: fixed`, `z-index: high`, overlays all content
- Hero section sits at top with the nav overlaid on it

## Z-Index Layers
1. Nav (fixed, highest z-index)
2. Nav dropdown menu (higher than nav body)
3. Page content (baseline)

## Sticky Elements
- **Nav** only — fixed position throughout scroll

## Component Dependencies
- Chapter sections (Tools/Craft/Teams) share identical structure → one reusable component
- Case studies cards are repeated → one card component
- Footer nav uses same link style as page nav
