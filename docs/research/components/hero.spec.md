# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Screenshot:** `docs/design-references/hero-desktop.png`
- **Interaction model:** static (videos autoplay)

## DOM Structure
```
section height:889px, bg:white, position:relative, overflow:hidden
  ├── div.video-collage — absolute, top:0, left:0, width:100%, height:~390px, overflow:hidden
  │     ├── video[Intro] — 1905x900, autoplay, muted, plays once
  │     └── video[Loop]  — 1905x900, autoplay, muted, loop (starts after intro? Both shown)
  └── div.text-area — absolute or flow, bottom portion
        ├── p.subtitle (top-left) "How designers are evolving their tools, craft, and teams with AI"
        ├── h1 (center-right) "AI in Design Report 2026"
        ├── p.byline (bottom-left) "BY DESIGNER FUND IN PARTNERSHIP WITH FOUNDATION CAPITAL"
        └── div.scroll-cta (bottom-center) "Scroll to read ↓"
```

## Computed Styles

### Section container
- width: 100%
- height: 889px (at 1440px viewport)
- backgroundColor: rgb(255, 255, 255)
- position: relative
- overflow: hidden

### Video collage area
- position: absolute (or relative)
- top: 0
- left: 0
- width: 100%
- height: ~390px (or ~330-400px)
- overflow: hidden
- The video fills the full width at 1905px, showing a horizontal slice of the 900px tall video

### Intro video
- width: 100%
- height: auto (or 390px with object-fit: cover)
- autoplay: true
- muted: true
- loop: false (plays once, then Loop video takes over)
- src: /videos/hero-intro.webm

### Loop video
- Same dimensions as Intro
- autoplay: true
- muted: true
- loop: true
- src: /videos/hero-loop.webm
- Hidden initially, shown after Intro ends (or shown alongside with opacity)

### Subtitle text (top-left, below video strip)
- position: absolute or flow
- top: ~395px
- left: 24px (or page edge padding)
- fontSize: 20px
- fontFamily: Beausite Classic Regular, weight 400
- letterSpacing: -0.2px
- lineHeight: 24px
- color: rgb(0, 0, 0)
- maxWidth: ~280px
- text: "How designers are evolving their tools, craft, and teams with AI"

### H1 "AI in Design Report 2026"
- position: absolute
- center-right of page
- left: ~45% or centered on right half
- fontSize: 120px
- fontFamily: Beausite Classic Medium, weight 500
- letterSpacing: -7.2px
- lineHeight: 114px
- color: rgb(0, 0, 0)
- The text wraps to 2 lines: "AI in Design Report" / "2026" — or wraps naturally

### Byline (bottom-left)
- position: absolute
- bottom: ~60px
- left: 24px
- fontSize: 13px
- fontFamily: Beausite Classic Medium, weight 500
- textTransform: uppercase
- letterSpacing: -0.48px
- color: rgb(0, 0, 0)
- text: "BY DESIGNER FUND IN PARTNERSHIP\nWITH FOUNDATION CAPITAL"

### "Scroll to read" CTA (bottom-center)
- position: absolute
- bottom: ~60px
- left: ~50%
- display: flex
- alignItems: center
- gap: 8px
- fontSize: 18px
- fontFamily: Beausite Classic Medium, weight 500
- letterSpacing: -0.54px
- color: rgb(0, 0, 0)
- Contains: "Scroll to read" text + "↓" arrow icon

## States & Behaviors

### Video playback
- On mount: Play intro video (hero-intro.webm) once
- After intro ends: Show/switch to loop video (hero-loop.webm) which loops forever
- Implementation: Use React state + onEnded event handler

### No other animations observed
- Static text placement
- No scroll-driven effects

## Assets
- /videos/hero-intro.webm (1905x900, autoplay once)
- /videos/hero-loop.webm (1905x900, loop)

## Text Content (verbatim)
- Subtitle: "How designers are evolving their tools, craft, and teams with AI"
- H1: "AI in Design Report 2026"
- Byline: "BY DESIGNER FUND IN PARTNERSHIP WITH FOUNDATION CAPITAL"
- CTA: "Scroll to read ↓"

## Responsive Behavior
- **Desktop (1440px):** As described — tall hero with video strip at top, large text below
- **Mobile (390px):** Video strip still at top (shorter height), H1 scales down significantly (perhaps 60-70px), single column text
- **Breakpoint:** ~768px — stack subtitle above h1 on tablet
