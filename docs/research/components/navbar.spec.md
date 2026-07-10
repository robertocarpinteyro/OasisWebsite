# Navbar Specification

## Overview
- **Target file:** `src/components/Navbar.tsx`
- **Screenshot:** `docs/design-references/hero-desktop.png`
- **Interaction model:** static (fixed position overlay)

## DOM Structure
```
div[Nav Container] position:fixed, width:100%, height:56px, z-index:50
  └── nav[Collapsed] - full-width flex row, height:56px
        ├── a[Logo container] - width:160px, height:56px, bg black, absolute left:0
        │     └── img (SVG of "AiiD 26" logo in white/off-white)
        ├── a[Read the Report button] - width:~400px left-center, height:56px, bg orange
        │     └── p "Read the Report" + "+" icon
        ├── div[DSK Menu Right] - position:absolute, right:0
        │     ├── a "About" text link + "+" icon
        │     └── a "Case Studies" text link + "+" icon
        └── div[dropdown menu - hidden by default]
              background: rgb(205, 171, 254) (lavender)
              Contains: Tools/01, Craft/02, Teams/03 chapter links
```

## Computed Styles

### Nav Container wrapper
- position: fixed
- top: 0
- left: 0
- width: 100%
- height: 56px
- z-index: 50
- background: transparent (rgba(0,0,0,0))

### Logo area
- position: absolute
- left: 0
- top: 0
- width: 160px
- height: 56px
- backgroundColor: rgb(0, 0, 0)
- display: flex
- alignItems: center
- justifyContent: center
- The logo is an SVG with white/off-white "AiiD 26" text

### "Read the Report +" CTA button
- position: absolute
- left: 160px (next to logo)
- height: 56px
- width: ~400px (or flex-based)
- backgroundColor: rgb(254, 113, 65) (orange)
- display: flex
- alignItems: center
- paddingLeft: 24px, paddingRight: 24px
- Text: "Read the Report +" 
- fontSize: 18px
- fontFamily: Beausite Classic, weight 500
- letterSpacing: -0.54px
- color: rgb(0, 0, 0)

### Right nav links (About, Case Studies)
- position: absolute
- right: 0
- height: 56px
- display: flex
- alignItems: center
- gap: 24px
- paddingRight: 24px
- Text: "About +" / "Case Studies +"
- fontSize: 18px
- fontFamily: Beausite Classic Medium, weight 500
- letterSpacing: -0.54px
- color: rgb(0, 0, 0)

### Dropdown menu (when "Read the Report +" is clicked)
- backgroundColor: rgb(205, 171, 254) (lavender)
- position: absolute
- top: 56px
- left: 0
- width: ~560px
- padding: 24px
- Contains:
  - "Tools" with "01" number
  - "Craft" with "02" number
  - "Teams" with "03" number
  - "©2026 DESIGNER FUND, FOUNDATION CAPITAL. ALL RIGHTS RESERVED" small text

## States & Behaviors

### Default state
- Nav is fixed at top, transparent background
- Logo black, CTA orange, links black on white (page shows through)

### Hover states
- CTA button: likely slight opacity or bg-color darkening
- Nav links: underline on hover

### Dropdown open state
- Click "Read the Report +" → lavender dropdown opens below
- Dropdown contains chapter nav items

## Text Content (verbatim)
- Logo: "AiiD 26" (SVG, white text on black bg)
- CTA: "Read the Report +"
- Nav links: "About +" | "Case Studies +"
- Dropdown items: "Tools 01" | "Craft 02" | "Teams 03"
- Dropdown footer: "©2026 DESIGNER FUND, FOUNDATION CAPITAL. ALL RIGHTS RESERVED"
- "Case Studies" dropdown items: "Framer 01 Coming soon", "Sierra 02 Coming soon", "Shopify 03 Coming soon", "Notion 04 Coming soon", "Stripe 05 Coming soon", "Linear 06 Coming soon", "Anthropic 07 Coming soon"

## Assets
- Logo: inline SVG (recreate the "AiiD 26" brand mark or use text)

## Responsive Behavior
- **Desktop (1440px):** Full layout as described
- **Mobile (390px):** Show only logo (black) + "Menu +" button on right (orange)
- **Breakpoint:** ~768px
