# DarkSections Specification (Email + Methodology + Footer)

## Overview
- **Target files:**
  - `src/components/EmailSignupSection.tsx`
  - `src/components/MethodologySection.tsx`
  - `src/components/Footer.tsx`
- **Interaction model:** EmailSignup has form interaction; others are static

All three sections share the same black background (rgb(0, 0, 0)) and white text.

---
# EmailSignupSection

## DOM Structure
```
section — black bg, padding: 80px 24px, text-align:center
  ├── h2 "Get new case studies\n& report markdown"
  ├── p.subtitle "Download the markdown version of the report, ready to drop into any tool. Get notified as new case studies go live."
  ├── form — max-width: 520px, margin: 0 auto, display:flex, flex-row
  │     ├── input[type=email] placeholder="Your email" — flex:1, padding: 16px 20px, bg:white, border:none
  │     └── button[type=submit] "Submit" — padding: 16px 24px, bg: rgb(254, 113, 65) (orange), color:black, fontWeight:500
  └── p.fine-print "By subscribing, you agree to receive communications from Designer Fund and Foundation Capital in accordance with their privacy policies."
```

## Computed Styles

### Section
- backgroundColor: rgb(0, 0, 0)
- padding: 80px 24px
- textAlign: center
- color: rgb(255, 255, 255)

### H2
- fontSize: ~50-60px
- fontFamily: Beausite Classic Medium, weight 500
- letterSpacing: -2px
- lineHeight: 1.1
- color: rgb(255, 255, 255)
- maxWidth: 700px
- margin: 0 auto 24px

### Subtitle
- fontSize: 18px or 20px
- fontFamily: Beausite Classic Regular, weight 400
- color: rgb(255, 255, 255) or rgba(255,255,255,0.7)
- maxWidth: 520px
- margin: 0 auto 32px

### Form
- maxWidth: 520px
- width: 100%
- display: flex
- flexDirection: row
- margin: 0 auto

### Email input
- flex: 1
- padding: 16px 20px
- backgroundColor: rgb(255, 255, 255)
- border: none
- fontSize: 16px
- fontFamily: Beausite Classic Regular
- color: rgb(0, 0, 0)
- outline: none

### Submit button
- padding: 16px 24px
- backgroundColor: rgb(254, 113, 65)
- color: rgb(0, 0, 0)
- border: none
- fontSize: 16px
- fontFamily: Beausite Classic Medium, weight 500
- cursor: pointer
- whiteSpace: nowrap

### Fine print
- fontSize: 13px or 14px
- color: rgba(255, 255, 255, 0.6)
- marginTop: 16px
- maxWidth: 520px
- margin: 16px auto 0

---
# MethodologySection

## DOM Structure
```
section — black bg, border-top: 1px solid rgba(255,255,255,0.2)
  └── div.container — full-width grid/flex
        ├── div.label-col "METHODOLOGY\nThis report draws from"
        ├── div.stat "906\nSurvey responses"
        ├── div.stat "25+\nInterviews"
        └── div.stat "50+\nPublic sources"
```

## Computed Styles

### Section
- backgroundColor: rgb(0, 0, 0)
- borderTop: 1px solid rgba(255,255,255,0.15)

### Container
- display: grid or flex
- gridTemplateColumns: 1fr 1fr 1fr 1fr (or 25% each)
- width: 100%

### Label column
- padding: 48px 24px
- borderRight: 1px solid rgba(255,255,255,0.15)

### "METHODOLOGY" label
- fontSize: 13px
- fontFamily: Geist Mono
- textTransform: uppercase
- color: rgba(255,255,255,0.6)
- marginBottom: 16px

### "This report draws from" text
- fontSize: 20px or 24px
- fontFamily: Beausite Classic Medium, weight 500
- color: rgb(255, 255, 255)

### Stat columns
- padding: 48px 24px
- borderRight: 1px solid rgba(255,255,255,0.15)

### Stat number (906, 25+, 50+)
- fontSize: 80px or 100px
- fontFamily: Beausite Classic Medium, weight 500
- letterSpacing: -4px
- lineHeight: 1
- color: rgb(255, 255, 255)

### Stat label
- fontSize: 16px
- fontFamily: Beausite Classic Regular
- color: rgba(255,255,255,0.7)
- marginTop: 8px

---
# Footer

## DOM Structure
```
section — black bg
  ├── div.big-text "Ai in Design\n2026™" — huge display text
  └── div.bottom-bar — flex row, border-top: 1px solid rgba(255,255,255,0.15)
        ├── div.nav-cols — flex row
        │     ├── div.col "REPORT PARTNERS": Anthropic, Framer, Stripe, Sierra, Notion, Shopify, Linear
        │     └── div.col "REPORT": Read the Report, About, Case Studies
        ├── div.logos — center-right
        │     ├── img designer-fund-logo.svg
        │     ├── span "•"
        │     └── img foundation-capital-logo.svg
        └── p.copyright
              "©2026 Designer Fund, Foundation Capital. All rights reserved"
              "Made in Framer by ++hellohello"
```

## Computed Styles

### Big text "Ai in Design 2026™"
- fontSize: ~200-250px (very large, fills full width)
- fontFamily: Beausite Classic Medium or Bold, weight 700
- letterSpacing: -10px (very tight)
- lineHeight: 0.85
- color: rgb(255, 255, 255)
- padding: 0 24px

### Navigation columns header
- fontSize: 13px
- fontFamily: Geist Mono
- textTransform: uppercase
- color: rgba(255,255,255,0.5)
- marginBottom: 16px

### Navigation links
- fontSize: 18px
- fontFamily: Beausite Classic Regular, weight 400
- color: rgb(255, 255, 255)
- display: block
- marginBottom: 8px
- textDecoration: none
- hover: underline

### Copyright/footer bar
- fontSize: 13px or 14px
- color: rgba(255,255,255,0.5)
- borderTop: 1px solid rgba(255,255,255,0.15)
- padding: 16px 24px
- display: flex
- justifyContent: space-between
- alignItems: center

### "Made in Framer" text
- fontSize: 14px
- color: rgba(255,255,255,0.5)
- position: right

---
## Text Content (verbatim)

EmailSignup:
- H2: "Get new case studies & report markdown"
- Subtitle: "Download the markdown version of the report, ready to drop into any tool. Get notified as new case studies go live."
- Placeholder: "Your email"
- Button: "Submit"
- Fine print: "By subscribing, you agree to receive communications from Designer Fund and Foundation Capital in accordance with their privacy policies."

Methodology:
- Label: "METHODOLOGY"
- Text: "This report draws from"
- Stats: "906 Survey responses" | "25+ Interviews" | "50+ Public sources"

Footer:
- Big text: "Ai in Design 2026™"
- REPORT PARTNERS: Anthropic, Framer, Stripe, Sierra, Notion, Shopify, Linear
- REPORT: Read the Report, About, Case Studies
- Copyright: "©2026 Designer Fund, Foundation Capital. All rights reserved"
- Credit: "Made in Framer by ++hellohello"

## Assets
- /images/designer-fund-logo.svg
- /images/foundation-capital-logo.svg

## Responsive Behavior
- **Desktop:** Big footer text at full width; 4-column methodology grid; 2-col nav
- **Mobile:** Big text scales down; methodology stats stack; nav stacks vertically
