# ChapterSection Specification (Reusable — 3 variants)

## Overview
- **Target file:** `src/components/ChapterSection.tsx`
- **Interaction model:** static

## DOM Structure
```
section — full-width, height:889px (at desktop), backgroundColor varies per chapter
  └── div.px-global — centered content, display:flex, flexDirection:row
        ├── div.col-left — ~45%, height:full, overflow:hidden
        │     └── video — autoplay, muted, loop, object-fit:cover, 100% w/h
        └── div.col-right — ~55%, padding: 48px 64px, display:flex, flexDirection:column, justifyContent:space-between
              ├── div.header-row — flex row, justifyContent:space-between, alignItems:flex-start
              │     ├── h2.chapter-title "The great toolstack shakeup" (or Craft/Teams variant)
              │     └── span.chapter-number "Tools" (large 120px number-like text)
              ├── p.description (body text)
              ├── div.topics-list
              │     ├── p.label "IN THIS CHAPTER, WE'LL COVER:"
              │     └── ul — list items with border-bottom dividers
              │           ├── li "The most-used AI design tools"
              │           └── li ... (4-5 items per chapter)
              └── a.cta-button — full-width black bar, "Read the [Chapter] Chapter →"
```

## Computed Styles

### Section
- width: 100%
- height: 889px
- backgroundColor: varies (see variants below)
- borderTop: 1px solid rgb(0, 0, 0)

### px-global inner container
- display: flex
- flexDirection: row
- width: 100%
- height: 100%
- maxWidth: 100% (full bleed)

### Left video column
- width: ~45% (approximately 640px of 1440)
- height: 100%
- overflow: hidden
- position: relative
- video element: width:100%, height:100%, objectFit:cover

### Right text column
- width: ~55% (approximately 800px)
- height: 100%
- display: flex
- flexDirection: column
- justifyContent: space-between
- padding: 48px 64px

### Chapter number label (e.g. "Tools")
- fontSize: 120px
- fontFamily: Beausite Classic Medium, weight 500
- letterSpacing: -7.2px
- lineHeight: 114px
- color: rgb(0, 0, 0)
- This is the large decorative number/word (e.g. "Tools", "Craft", "Teams")

### Chapter title (h2)
- fontSize: 40px
- fontFamily: Beausite Classic Medium, weight 500
- letterSpacing: -1.6px
- lineHeight: 44px
- color: rgb(0, 0, 0)
- maxWidth: ~480px

### Description paragraph
- fontSize: 20px
- fontFamily: Beausite Classic Regular, weight 400
- letterSpacing: -0.2px
- lineHeight: 28px
- color: rgb(0, 0, 0)

### "IN THIS CHAPTER, WE'LL COVER:" label
- fontSize: 13px
- fontFamily: Geist Mono or Beausite Classic Medium
- textTransform: uppercase
- letterSpacing: 0.3px
- color: rgb(0, 0, 0)
- marginBottom: 16px

### Topic list items
- fontSize: 20px
- fontFamily: Beausite Classic Regular, weight 400
- letterSpacing: -0.2px
- color: rgb(0, 0, 0)
- borderBottom: 1px solid rgba(0,0,0,0.2)
- padding: 12px 0
- display: block

### CTA button "Read the [X] Chapter →"
- display: flex
- width: 100%
- backgroundColor: rgb(0, 0, 0)
- color: rgb(255, 255, 255)
- fontSize: 20px
- fontFamily: Beausite Classic Medium, weight 500
- padding: 20px 24px
- justifyContent: space-between
- alignItems: center
- cursor: pointer

## Variants

### Tools Chapter
- bgColor: rgb(254, 113, 65) (orange)
- chapterWord: "Tools"
- title: "The great toolstack shakeup"
- description: "AI usage has surged, but the toolstack is still in flux. Designers are using double the number of off-the-shelf tools than they did in 2025, and they're building custom software with AI that matches how they like to work. As everyone rushes to keep up with new releases, reliable output quality remains the largest area for improvement."
- topics: ["The most-used AI design tools", "The toolstack that's multiplying", "What makes tools stick (+ why many don't)", "Designers as builders of their own tools", "Tool fatigue and the pressure to keep up"]
- ctaText: "Read the Tools Chapter"
- video: /videos/chapter-tools.webm

### Craft Chapter
- bgColor: rgb(205, 171, 254) (lavender)
- chapterWord: "Craft"
- title: "Craft in the age of infinite output"
- description: "Everyone is shipping faster. But is speed good for craft? AI has unlocked a new gear for designers: they're ideating faster, prototyping more, and learning to code. Half of respondents have pushed AI-generated code to production. At the same time, we hear concerns about craft atrophy and the loneliness of designing alongside AI instead of teammates."
- topics: ["Coding as a core design skill", "Prototyping as a default output", "The tension between speed and quality", "Preserving judgment and taste", "The trend toward designers as builders"]
- ctaText: "Read the Craft Chapter"
- video: /videos/chapter-craft.webm

### Teams Chapter
- bgColor: rgb(209, 221, 211) (sage)
- chapterWord: "Teams"
- title: "Redesigning the design org"
- description: "AI gave designers new powers. Now organizations need to adapt. Roles are blurring as designers take on PM and engineering work, and vice versa. Hiring managers want AI fluency alongside a high bar for craft, vision, and storytelling. But few companies have updated performance reviews, team structures, or hiring practices to match how the work has changed."
- topics: ["How companies support AI adoption", "Blurring of design, PM, and engineering", "The messy nature of collaboration", "Changing expectations and company policy", "What hiring managers are now looking for"]
- ctaText: "Read the Teams Chapter"
- video: /videos/chapter-teams.webm

## Responsive Behavior
- **Desktop (1440px):** Two-column layout, left video + right text, height 889px
- **Tablet (768px):** Stack — video on top (50% height), text below
- **Mobile (390px):** Stack vertically, video as header image (200-300px height), text content below, chapter number smaller (~60px)
- **Breakpoint:** ~768px
