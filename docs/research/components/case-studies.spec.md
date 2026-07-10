# CaseStudiesSection Specification

## Overview
- **Target file:** `src/components/CaseStudiesSection.tsx`
- **Interaction model:** click-driven (carousel with ← → arrows)

## DOM Structure
```
section — white bg, borderTop: 1px solid black
  └── div.container — full width
        ├── div.header — flex row, space-between, padding 24px
        │     ├── div.left
        │     │     ├── p.label "VIDEO CASE STUDIES"
        │     │     └── h1 "Seven companies. Seven ways of navigating the same shift."
        │     └── div.arrows — flex row, gap: 16px
        │           ├── button.prev "←"
        │           └── button.next "→"
        └── div.carousel — overflow:hidden
              └── div.track — flex row, transition: transform, width: cards * count
                    └── [7 cards, see card structure below]
```

## Card Structure
```
div.card — min-width: 460px, flex-shrink: 0
  ├── div.image-wrap — position:relative, overflow:hidden
  │     ├── img — 460x333, objectFit:cover, filter:grayscale(100%)
  │     └── div.badge "Coming soon" — position:absolute, top:12px, left:12px
  │           small white text on transparent/dark bg
  ├── div.accent-bar — height:4px, backgroundColor: rgb(205, 171, 254) (lavender)
  ├── p.company-name — e.g. "Stripe", fontSize:40px
  ├── p.tagline — e.g. "Creating the conditions for adoption"
  ├── hr — 1px solid border
  └── a.get-notified — flex row, space-between
        ├── span "Get notified"
        └── span "→"
```

## Computed Styles

### Section
- backgroundColor: rgb(255, 255, 255)
- borderTop: 1px solid rgb(0, 0, 0)
- paddingBottom: 80px

### Label "VIDEO CASE STUDIES"
- fontSize: 13px
- fontFamily: Geist Mono or Beausite Classic
- textTransform: uppercase
- letterSpacing: 0.3px

### H1 heading
- fontSize: ~50-60px or large
- fontFamily: Beausite Classic Medium, weight 500
- letterSpacing: -2px
- lineHeight: 1.1
- maxWidth: ~600px

### Arrow buttons
- width: 48px
- height: 48px
- border: 1px solid rgb(0, 0, 0)
- backgroundColor: transparent
- borderRadius: 50% or 0
- fontSize: 18px
- cursor: pointer
- hover: bg black, color white

### Card
- minWidth: 460px (shows 4 cards at 1440px desktop, partial 5th)
- flex-shrink: 0
- marginRight: 2px (tight gap)

### Card image
- width: 100% (460px)
- height: 333px
- objectFit: cover
- filter: grayscale(100%) (B&W effect)

### "Coming soon" badge
- position: absolute
- top: 12px
- left: 12px
- backgroundColor: rgba(255,255,255,0.9) or rgb(255,255,255)
- color: rgb(0,0,0)
- fontSize: 12px
- fontFamily: Geist Mono
- padding: 4px 8px

### Lavender accent bar below image
- height: 4px
- backgroundColor: rgb(205, 171, 254)
- width: 100%

### Company name
- fontSize: 40px
- fontFamily: Beausite Classic Medium, weight 500
- letterSpacing: -1.6px
- lineHeight: 44px
- color: rgb(0, 0, 0)
- marginTop: 16px

### Tagline
- fontSize: 16px or 18px
- fontFamily: Beausite Classic Regular, weight 400
- color: rgb(0, 0, 0)
- marginTop: 8px

### "Get notified →" link
- display: flex
- justifyContent: space-between
- fontSize: 16px or 18px
- fontFamily: Beausite Classic Medium
- color: rgb(0, 0, 0)
- borderTop: 1px solid rgb(0, 0, 0)
- paddingTop: 12px
- marginTop: 16px
- cursor: pointer

## Per-State Content (Carousel Data)
All 7 cards (left to right order as seen):

1. Framer — "01" — "Coming soon" — tagline: ?
   Image: /images/person-1.png (1916x1078, B&W)
   
2. Sierra — "02" — "Coming soon" — tagline: "Scaling craft, keeping the bar"
   Image: /images/person-2.png
   
3. Shopify — "03" — "Coming soon" — tagline: "Growing as a designer"
   Image: /images/person-7.png
   
4. Notion — "04" — "Coming soon" — tagline: ?
   Image: /images/person-6.png
   
5. Stripe — "05" — "Coming soon" — tagline: "Creating the conditions for adoption"
   Image: /images/person-5.png
   
6. Linear — "06" — "Coming soon" — tagline: ?
   Image: /images/person-3.jpg
   
7. Anthropic — "07" — "Coming soon" — tagline: "When code is no longer the constraint"
   Image: /images/person-4.jpg

Note: Taglines for Framer, Notion, Linear are unknown — use empty string or placeholder.
All images are shown in grayscale (CSS filter: grayscale(100%)).

## Behavior — Carousel
- Shows 4 cards at once (partial 5th visible, hinting scrollability)
- ← prev button: slide left (show previous cards)
- → next button: slide right (show next cards)
- Transition: transform translateX, 0.3-0.4s ease
- At rightmost: ← button becomes active, → button disabled
- At leftmost: → button active, ← disabled

## Responsive Behavior
- **Desktop (1440px):** 4 cards visible, 460px each
- **Tablet (768px):** 2 cards visible
- **Mobile (390px):** 1 card visible, full-width
