# AboutSection Specification

## Overview
- **Target file:** `src/components/AboutSection.tsx`
- **Interaction model:** static

## DOM Structure
```
section — white bg
  ├── div.photo-container — full-width image, height ~500px
  │     └── img (about-photo, 1888x1062, object-fit:cover)
  └── div.text-container — right-aligned or centered
        ├── p.pull-quote "AI in Design 2026 aims to capture how AI is transforming tech design across designers' desks and within their teams." (large, 50px)
        └── div.body-text
              ├── p paragraph 1
              ├── p paragraph 2  
              └── p paragraph 3 (with "Sign up for new releases." link)
```

Note: The large photo at top 2374 may be in a separate section above the text. The layout appears to be: full-width photo on left side (about half-page), text on the right half, stacked.

Actually from screenshots: the photo appears as a wide banner image above the text section. The text section is right-aligned (text on right, left half is empty/spacing).

## Computed Styles

### Section
- backgroundColor: rgb(255, 255, 255)
- minHeight: ~1500px

### Full-width photo
- width: 100% (full bleed)
- height: ~500-600px
- objectFit: cover
- src: /images/katie-dill.jpg (the large 1888x1062 article photo, NOT the headshot)
  Note: file was named katie-dill.jpg but it's actually the about section photo.

### Pull quote text
- fontSize: 50px
- fontFamily: Beausite Classic Medium, weight 500
- letterSpacing: -2px (approx -4% of font size)
- lineHeight: 56px (approx 112% of 50px)
- color: rgb(0, 0, 0)
- maxWidth: ~700px (right half of page)
- marginLeft: auto (right-aligned or left-margin: 45%)

### Body paragraphs
- fontSize: 20px
- fontFamily: Beausite Classic Regular, weight 400
- letterSpacing: -0.2px
- lineHeight: 28px (approx)
- color: rgb(0, 0, 0)
- maxWidth: ~520px

## Text Content (verbatim)
Pull quote:
"AI in Design 2026 aims to capture how AI is transforming tech design across designers' desks and within their teams."

Paragraph 1:
"We ran our first AI in Design survey in early 2025 because we consistently heard designers and leaders ask, "How are others doing this, and what's working?" A year later, we're attempting to get a sense for what's changed and share firsthand perspectives."

Paragraph 2:
"The answers come from over 900 designers at startups, enterprises, and agencies who work across disciplines like product design, brand design, research, and design engineering. We also conducted over 20 interviews with leaders at companies actively navigating this shift."

Paragraph 3:
"Given how quickly practices are evolving, we'll continue to release new findings throughout the year, including case studies about design at companies like Anthropic, Sierra, Stripe, Notion, Shopify, Linear, and Framer. Sign up for new releases."

## Assets
- /images/katie-dill.jpg → use this as the about section banner photo (1888x1062)
- "Sign up for new releases." → underlined link

## Responsive Behavior
- **Desktop:** Text on right half of page (left padded), photo full-width above
- **Mobile:** Stack vertically — photo then text, single column
