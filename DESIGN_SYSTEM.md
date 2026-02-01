# 🎨 Design System & Visual Reference

Complete visual design specification for the IEEE CS Student Chapter website.

## 📐 Layout Grid

### Desktop (1200px+)
```
┌─────────────────────────────────────────────────────┐
│                    NAVIGATION                        │
├─────────────────────────────────────────────────────┤
│                                                      │
│                    HERO SECTION                      │
│                                                      │
├─────────────────────────────────────────────────────┤
│                                                      │
│               INTRODUCTION SECTION                   │
│                                                      │
├─────────────────────────────────────────────────────┤
│  Stat 1   │   Stat 2   │   Stat 3   │   Stat 4    │
├─────────────────────────────────────────────────────┤
│  Feature  │  Feature   │  Feature                    │
├─────────────────────────────────────────────────────┤
│   About Content    │    Faculty Advisor Card        │
├─────────────────────────────────────────────────────┤
│ Member │ Member │ Member │ Member │ Member         │
│ Member │ Member │ Member │ Member │ Member         │
├─────────────────────────────────────────────────────┤
│   Upcoming Events / Past Events (Tabs)              │
├─────────────────────────────────────────────────────┤
│  Gallery  │  Gallery  │  Gallery                     │
│  Gallery  │  Gallery  │  Gallery                     │
├─────────────────────────────────────────────────────┤
│  Contact 1   │  Contact 2   │  Contact 3   │ Contact4 │
├─────────────────────────────────────────────────────┤
│                     FOOTER                           │
└─────────────────────────────────────────────────────┘
```

### Mobile (< 480px)
```
┌────────────────────────┐
│   MOBILE NAVIGATION    │
├────────────────────────┤
│     HERO SECTION       │
├────────────────────────┤
│ INTRODUCTION SECTION   │
├────────────────────────┤
│    Statistics (1:1)    │
│    Statistics (1:1)    │
│    Statistics (1:1)    │
│    Statistics (1:1)    │
├────────────────────────┤
│   Featured Activity    │
│   Featured Activity    │
│   Featured Activity    │
├────────────────────────┤
│   About Content        │
│   Faculty Card         │
├────────────────────────┤
│   Committee (1:1)      │
│   Committee (1:1)      │
│   Committee (1:1)      │
├────────────────────────┤
│      Events Tabs       │
│   Event Card           │
│   Event Card           │
├────────────────────────┤
│   Gallery (1:1)        │
│   Gallery (1:1)        │
│   Gallery (1:1)        │
├────────────────────────┤
│   Contact Card         │
│   Contact Card         │
├────────────────────────┤
│       FOOTER           │
└────────────────────────┘
```

---

## 🎨 Color Palette

### Primary Colors
```
IEEE Blue         Dark Text         White
#00629B           #1a1a1a           #ffffff
████████████      ████████████      ████████████
Deep, Professional  Professional     Clean
```

### Secondary Colors
```
Light Gray        Border Gray       Accent Text
#f5f5f5           #e0e0e0           #555555
████████████      ████████████      ████████████
Subtle BG         Dividers          Secondary Text

Dark Theme BG     Link Hover
#1a1a1a           #004a75
████████████      ████████████
```

### Color Usage

| Element | Color | Hex | Usage |
|---------|-------|-----|-------|
| Primary Brand | IEEE Blue | #00629B | Headings, Links, Buttons |
| Body Text | Dark Text | #1a1a1a | Main content |
| Secondary Text | Accent Text | #555555 | Descriptions |
| Backgrounds | Light Gray | #f5f5f5 | Section backgrounds |
| Dividers | Border Gray | #e0e0e0 | Lines, borders |
| Clean Areas | White | #ffffff | Cards, content |
| Hover State | Darker Blue | #004a75 | Interactive feedback |
| Footer BG | Dark Text | #1a1a1a | Footer area |
| Footer Text | Light Gray | #bbb | Footer content |

---

## 📏 Typography Hierarchy

### Heading Levels

```
H1 - 2.5rem, Montserrat Bold (3000 chars)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IEEE Computer Society Student Chapter


H2 - 2.0rem, Montserrat Bold (800-1500 chars)
━━━━━━━━━━━━━━━━━━━━━━━━━
About IEEE Computer Society


H3 - 1.3rem, Montserrat SemiBold (300-600 chars)
━━━━━━━━━━━━━━━━━
Faculty Advisor


Body Text - 1.0rem, Inter Regular (3000-5000 chars)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
IEEE Computer Society is the world's leading computing 
membership organization and the trusted voice for computing 
professionals. Our Student Chapter is dedicated to fostering 
technical excellence, promoting innovation, and building a 
community of future computing leaders.


Small Text - 0.85-0.9rem, Inter Regular
━━━━━━━━━━━━━━━
Meta information
```

### Font Weights

| Weight | Usage | Font |
|--------|-------|------|
| 300 | Light body text | Inter |
| 400 | Regular text | Inter |
| 500 | Emphasized text | Inter |
| 600 | Subheadings, buttons | Montserrat |
| 700 | Main headings | Montserrat |

---

## 🔲 Component Sizes

### Buttons
```
Primary Button
┌─────────────────┐
│  About Us       │  Height: 44px
│                 │  Padding: 12px 32px
└─────────────────┘  Font: 15px
Width varies (min 150px)

Secondary Button
┌─────────────────┐
│  More Events    │  Border: 2px
│                 │  Same sizing as primary
└─────────────────┘
```

### Cards
```
Featured Card
┌──────────────────────────┐
│ January 2026             │  Card: 16px padding
│ ─────────────────────    │  Border: 4px left
│ Advanced Web Dev         │  Image area: if needed
│ Comprehensive workshop.. │
│ Learn More →             │
└──────────────────────────┘
Min Width: 280px | Max Width: 100%
Gap: 2rem between cards
```

### Statistics Grid
```
┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
│  150+    │  │  25+     │  │  5       │  │  30+     │
│ Members  │  │  Events  │  │ Years    │  │ Sessions │
└──────────┘  └──────────┘  └──────────┘  └──────────┘
Min: 200px per card | Gap: 2rem
```

---

## 📊 Spacing System

### Base Unit: 1rem (16px)

```
Micro:    0.25rem (4px)
Small:    0.5rem  (8px)
Base:     1rem    (16px)
Medium:   1.5rem  (24px)
Large:    2rem    (32px)
XL:       3rem    (48px)
XXL:      5rem    (80px)
```

### Common Spacing

| Element | Spacing | Value |
|---------|---------|-------|
| Section padding (top/bottom) | XXL | 5rem |
| Section padding (mobile) | Large | 3rem |
| Card padding | Medium | 1.5rem |
| Container margin | Large | 2rem |
| Gap between items | Large | 2rem |
| Gap (mobile) | Medium | 1.5rem |
| Line height | 1.6x | 1.6 |
| Letter spacing | -0.5px | Headings |

---

## 🎯 Component States

### Button States
```
Normal State          Hover State           Active State
┌─────────────┐      ┌─────────────┐       ┌─────────────┐
│ About Us    │  →   │ About Us    │  →    │ About Us    │
└─────────────┘      └─────────────┘       └─────────────┘
#00629B              #004a75               Underline
                     Lift 2px               Darker

Focus State (Keyboard)
┌─────────────┐
│ About Us    │ ← Outline: 2px #00629B
└─────────────┘   Offset: 2px
```

### Link States
```
Normal: #00629B
Hover: #004a75 + Underline animation
Visited: (same as normal, no change)
Focus: 2px outline
```

### Card States
```
Normal                  Hover                   Hover + Focus
Box shadow: none   →    Box shadow: 0 4px 12px   + Outline
Transform: none    →    Transform: translateY(-2px)
                        ┌────────┐
```

---

## 🖼️ Image Specifications

### Committee Member Photos
```
Aspect Ratio: 1:1 (Square)
Recommended Size: 200px × 200px
Display Size: 150px × 150px
Border Radius: 4px
Object-fit: cover
```

### Gallery Images
```
Aspect Ratio: 16:9 or 1:1
Recommended: 1200px × 675px (16:9)
Display Size: Responsive (100% width)
Height: 220px (fixed)
Border Radius: 4px
Object-fit: cover
```

### Event Photos
```
Display Size: Responsive
Height: 200-300px
Lazy load: Optional
Format: JPG or WebP
Quality: 80-85%
```

---

## 📱 Breakpoints & Responsive Behavior

### Desktop (1200px+)
```
Navigation: Horizontal menu
Grid: Multi-column (3-4 items)
Layout: Side-by-side content
Font sizes: Full size
```

### Tablet (768px - 1199px)
```
Navigation: Hamburger menu
Grid: 2 columns (some 3)
Layout: Adjusted spacing
Font sizes: 95% of desktop
```

### Mobile (480px - 767px)
```
Navigation: Full hamburger
Grid: Single column
Layout: Stacked content
Font sizes: Mobile optimized
Padding: 1rem (reduced)
```

### Small Mobile (< 480px)
```
Navigation: Compact hamburger
Grid: Single column
Layout: Fully stacked
Font sizes: 90% of base
Buttons: Full width
```

---

## 🎬 Animation Specifications

### Transitions
```
Duration: 0.3s
Easing: cubic-bezier(0.4, 0, 0.2, 1)
Used for: Hover effects, transitions
```

### Animations
```
Fade In
From: opacity 0, translateY(20px)
To: opacity 1, translateY(0)
Duration: 0.6s

Slide In Left
From: translateX(-30px), opacity 0
To: translateX(0), opacity 1
Duration: 0.6s

Parallax (Hero)
Scroll effect: translateY(scrollTop * 0.05px)
Subtle and professional
```

### Scroll Behavior
```
Smooth scroll: 1.2s duration
No scroll bounce
Lenis.js configuration
Professional easing
```

---

## ♿ Accessibility Specifications

### Color Contrast
```
#00629B on #ffffff: 4.5:1 ✓ AA
#1a1a1a on #ffffff: 16.3:1 ✓ AAA
#555555 on #ffffff: 7.5:1 ✓ AAA
```

### Font Sizes
```
Minimum body text: 16px
Minimum meta text: 12px (with good contrast)
Heading minimum: 20px (H3)
Line height: 1.6 minimum
```

### Touch Targets
```
Minimum: 44px × 44px
Buttons: 44px minimum
Links: Sufficient padding
Spacing: 8px between targets
```

### Focus Indicators
```
Outline: 2px solid #00629B
Offset: 2px
Visible on all interactive elements
Not removed in any state
```

---

## 🚀 Performance Targets

### Sizes
```
index.html: < 40 KB
styles.css: < 30 KB
script.js: < 15 KB
Total: < 85 KB (< 20 KB gzipped)
```

### Load Times
```
First Contentful Paint: < 1s
Largest Contentful Paint: < 2.5s
Cumulative Layout Shift: < 0.1
Time to Interactive: < 3s
Lighthouse Score: > 90
```

### Performance Budget
```
HTML: 30%
CSS: 40%
JS: 15%
Fonts: 15%
```

---

## 🔍 Print Specifications

### Print Styling
```
Hide: Navigation, footer, CTA buttons
Margins: 1 inch all sides
Background: White
Text: Black
Images: Full width
Page breaks: Between sections
```

---

## 📋 Quality Checklist

### Visual Quality
- [ ] Colors accurate to spec
- [ ] Typography hierarchy clear
- [ ] Spacing consistent
- [ ] Alignment perfect
- [ ] Borders smooth
- [ ] Shadows subtle
- [ ] Animations smooth
- [ ] No layout shifts

### Functionality
- [ ] All links work
- [ ] Buttons responsive
- [ ] Forms functional
- [ ] Smooth scrolling
- [ ] Mobile menu works
- [ ] Tab navigation works
- [ ] No console errors
- [ ] Performance good

### Accessibility
- [ ] Color contrast OK
- [ ] Font sizes readable
- [ ] Touch targets large
- [ ] Focus visible
- [ ] Keyboard navigation
- [ ] Screen reader friendly
- [ ] ARIA labels present
- [ ] Semantic HTML

---

## 📐 Design Grid

### 12-Column Grid
```
┌──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┐
```

### Gutter Width: 2rem
### Column Width: ~60px (on 1200px viewport)

---

## 🎯 Brand Voice

### Typography
- Professional
- Academic
- Technical
- Formal but approachable

### Tone
- Credible
- Authoritative
- Inclusive
- Educational

### Visual Style
- Clean
- Minimal
- Structured
- Institutional

---

**Design System Version**: 1.0  
**Last Updated**: February 2026  
**Status**: Complete & Locked
