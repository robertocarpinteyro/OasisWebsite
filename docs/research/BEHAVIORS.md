# Behaviors — stateofaidesign.com

## Scroll Behaviors
- **Nav**: Fixed at top, transparent background initially. At scroll 0, the nav is transparent (blends with hero). No observed scroll-triggered background change detected.
- **No smooth scroll library** detected (no Lenis, no Locomotive Scroll).
- No scroll-snap detected on the page container.

## Nav Interactions
- **"Read the Report +"** button (orange, 18px Beausite Classic Medium) — clicking shows a dropdown menu with purple/lavender background (rgb(205, 171, 254)) and nav items: Tools 01, Craft 02, Teams 03 + copyright
- **"About +"** and **"Case Studies +"** — likely similar dropdown behavior
- Mobile: "Menu +" button replaces desktop nav links (hamburger equivalent)

## Hover States
- Nav links appear to have underline or color change on hover (not confirmed exact CSS)
- "Read the Report" button — orange bg, likely darkens on hover
- Chapter CTA buttons ("Read the Tools Chapter →") — black bg, likely subtle hover
- Case study cards — likely scale or opacity change on hover
- "Get notified →" links — likely underline appears

## Click Behaviors
- Nav "Read the Report +" → opens dropdown with chapter links
- "Scroll to read ↓" arrow at bottom of hero — likely smooth scrolls to Partners section
- Case Studies carousel has ← → arrows for navigation (click-driven)
- "Get notified" links — likely link to external form or email

## Animations
- Section entrance animations likely on scroll (fade-up/opacity) — Framer's built-in appear animations
- No confirmed CSS keyframe animations observed
- Hero collage images appear static (no animation)

## Responsive Behavior
### Desktop (1440px)
- Full layout as described in topology
- Chapter sections: 2-column (image left ~600px, text right ~600px)
- Case Studies: 4 cards visible at once in carousel

### Tablet (768px)
- Nav collapses to "Menu +" hamburger
- Chapter sections likely stack to single column
- Case Studies: 2 cards visible

### Mobile (390px)
- Full mobile layout, stacked single column
- Nav: "Menu +" hamburger only
- H1 font size reduces significantly
- Chapter sections: stack vertically

## Color Section Transitions
- White → White (Hero to Partners) — seamless
- White → White (About)
- White → Black+Sage (Quote) — sharp edge
- Sage → Orange (Quote to Tools) — sharp colored section boundary
- Orange → Lavender (Tools to Craft) — sharp edge
- Lavender → Sage (Craft to Teams) — sharp edge
- Sage → White (Teams to Case Studies) — sharp edge
- White → Black (Case Studies to Email) — sharp edge
