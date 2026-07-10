# PartnersBar Specification

## Overview
- **Target file:** `src/components/PartnersBar.tsx`
- **Interaction model:** static

## DOM Structure
```
section — white bg, height:398px, border-top: 1px solid black
  └── div.container — max-width centered, padding: 0 24px
        ├── p.label "OUR PARTNERS" (top-left)
        └── div.logos-row — flex row, evenly spaced, align center
              ├── Notion logo (SVG)
              ├── Sierra logo (SVG/text)
              ├── Framer logo (SVG)
              ├── Linear logo (SVG)
              ├── Anthropic logo (text "ANTHROPIC")
              ├── Shopify logo (SVG)
              └── Stripe logo (SVG/text "Stripe")
```

## Computed Styles

### Section
- backgroundColor: rgb(255, 255, 255)
- height: 398px (at desktop)
- borderTop: 1px solid rgb(0, 0, 0)
- display: flex
- flexDirection: column
- justifyContent: center

### Label "OUR PARTNERS"
- fontSize: 13px
- fontFamily: Beausite Classic Medium or Geist Mono
- textTransform: uppercase
- letterSpacing: 0.5px or -0.48px
- color: rgb(0, 0, 0)
- marginBottom: ~24px

### Logos row
- display: flex
- flexDirection: row
- justifyContent: space-between (or space-around)
- alignItems: center
- width: 100%
- gap: 40px or space-between

### Individual logos
- height: ~24-32px
- color: rgb(0, 0, 0) (all black)
- The logos shown are: Notion (N icon + text), Sierra (flower icon + text), Framer (triangle icon + text), Linear (L icon + text), Anthropic ("ANTHROPIC\C" text), Shopify (shopping bag icon + text), Stripe (text)

## Assets
- Partner logos are SVG icons — implement as React SVG components in icons.tsx or use text

## Text Content (verbatim)
- Label: "OUR PARTNERS"
- Partners: Notion, Sierra, Framer, Linear, Anthropic, Shopify, Stripe

## Responsive Behavior
- **Desktop:** Single row of 7 logos, evenly spaced
- **Mobile:** 2-3 columns grid or smaller row with horizontal scroll
- **Breakpoint:** ~768px
