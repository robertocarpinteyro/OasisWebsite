# QuoteSection Specification

## Overview
- **Target file:** `src/components/QuoteSection.tsx`
- **Interaction model:** static

## DOM Structure
```
section — two-column, height:615px
  ├── div.col-left — 41.67% width (5/12), backgroundColor: rgb(0, 0, 0) (black)
  │     ├── div.quote-mark — large opening quotes "
  │     ├── img — circular headshot of Katie Dill (88x88px display)
  │     ├── p.name "Katie Dill"
  │     └── p.title "HEAD OF DESIGN, STRIPE"
  └── div.col-right — 58.33% width (7/12), backgroundColor: rgb(209, 221, 211) (sage/mint)
        └── p.quote "AI is sparking a creative renaissance in design. With new instruments, it's our chance to compose wholly new music."
```

## Computed Styles

### Section container
- display: flex
- flexDirection: row
- width: 100%
- height: 615px
- borderTop: 1px solid rgb(0, 0, 0)

### Left column (black)
- width: ~40% (approximately 600px on 1440)
- height: 615px
- backgroundColor: rgb(0, 0, 0)
- padding: 48px
- display: flex
- flexDirection: column
- justifyContent: flex-end (content at bottom)
- position: relative

### Quote mark (opening guillemet or large ")
- color: rgb(255, 255, 255) or rgb(128, 128, 128)
- fontSize: ~60px or large decorative
- position: absolute
- top: 40px
- left: 48px
- fontFamily: Beausite Classic Medium

### Person photo (headshot)
- width: 88px
- height: 88px
- borderRadius: 50%? or rectangular
- objectFit: cover
- src: /images/hero-abstract-1.png (the 176x176 headshot, downloaded as hero-abstract-1.png)
- Actually: file is `ILvJ4Wz4i6yJ8F12oB7DbSiYhI.png` downloaded as `/images/hero-abstract-1.png`

### Name text
- color: rgb(255, 255, 255)
- fontSize: 18px or 16px
- fontFamily: Beausite Classic Medium, weight 500
- marginTop: 16px

### Title text
- color: rgb(170, 170, 170) or similar muted white/gray
- fontSize: 13px
- fontFamily: Geist Mono or Beausite Classic Regular
- textTransform: uppercase
- letterSpacing: 0.5px

### Right column (sage)
- width: ~60%
- height: 615px
- backgroundColor: rgb(209, 221, 211)
- padding: 48px 64px
- display: flex
- alignItems: center

### Quote text
- fontSize: 40px (or ~36-44px)
- fontFamily: Beausite Classic Medium, weight 500
- letterSpacing: -1.6px
- lineHeight: 44px
- color: rgb(0, 0, 0)
- maxWidth: ~600px

## Text Content (verbatim)
- Name: "Katie Dill"
- Title: "HEAD OF DESIGN, STRIPE"
- Quote: "AI is sparking a creative renaissance in design. With new instruments, it's our chance to compose wholly new music."

## Assets
- /images/hero-abstract-1.png (Katie Dill's headshot, 176x176 actual size, display at 88x88)

## Responsive Behavior
- **Desktop:** Two-column side by side, left black, right sage
- **Mobile:** Stack vertically — black section first (with photo + name), sage section below (with quote)
