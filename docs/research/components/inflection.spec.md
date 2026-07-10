# InflectionSection Specification

## Overview
- **Target file:** `src/components/InflectionSection.tsx`
- **Interaction model:** static (possibly scroll-reveal animations)

## DOM Structure
```
section — white bg (overlay on yellow), border-top: 1px solid black
  └── div.container — padded, centered
        ├── p.label "AN INFLECTION POINT"
        ├── h1 "In 2025, designers were experimenting with AI. In 2026, they're rebuilding around it."
        └── div.stats-grid — 2 columns or inline
              ├── div.stat "Designers surveyed in 60+ countries."
              └── div.stat "Interviews with practitioners and leaders"
```

Note: There's a background section named "preface-target" with yellow (rgb(240, 255, 28)) but it appears white visually — likely an overlay or the yellow is only visible as a scroll-position marker.

## Computed Styles

### Section
- backgroundColor: rgb(255, 255, 255) (visible color)
- borderTop: 1px solid rgb(0, 0, 0)
- padding: 80px 24px or similar
- minHeight: ~794px

### Label "AN INFLECTION POINT"
- fontSize: 13px
- fontFamily: Geist Mono or Beausite Classic Medium
- textTransform: uppercase
- letterSpacing: 0.3px
- color: rgb(0, 0, 0)
- marginBottom: 32px

### H1 heading
- fontSize: 50px
- fontFamily: Beausite Classic Medium, weight 500
- letterSpacing: -2px (approximately)
- lineHeight: 56px (approximately)
- color: rgb(0, 0, 0)
- maxWidth: ~700px

### Stats items
- fontSize: 22px
- fontFamily: Beausite Classic Medium, weight 500
- color: rgb(0, 0, 0)
- marginTop: 48px
- Each stat is a line of text

## Text Content (verbatim)
- Label: "AN INFLECTION POINT"
- H1: "In 2025, designers were experimenting with AI. In 2026, they're rebuilding around it."
- Stat 1: "Designers surveyed in 60+ countries."
- Stat 2: "Interviews with practitioners and leaders"

## Responsive Behavior
- **Desktop:** Single column, left-aligned text
- **Mobile:** Same but smaller text
