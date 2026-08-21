---
name: Clinical Clarity
colors:
  surface: '#FFFFFF'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434655'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#006b5f'
  on-secondary: '#ffffff'
  secondary-container: '#6df5e1'
  on-secondary-container: '#006f64'
  tertiary: '#943700'
  on-tertiary: '#ffffff'
  tertiary-container: '#bc4800'
  on-tertiary-container: '#ffede6'
  error: '#EF4444'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#71f8e4'
  secondary-fixed-dim: '#4fdbc8'
  on-secondary-fixed: '#00201c'
  on-secondary-fixed-variant: '#005048'
  tertiary-fixed: '#ffdbcd'
  tertiary-fixed-dim: '#ffb596'
  on-tertiary-fixed: '#360f00'
  on-tertiary-fixed-variant: '#7d2d00'
  background: '#F8FAFC'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
  text-primary: '#0F172A'
  success: '#22C55E'
  warning: '#F59E0B'
typography:
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  margin-mobile: 16px
  margin-desktop: 32px
  gutter: 16px
  card-padding: 20px
  stack-gap: 12px
  section-gap: 32px
---

## Brand & Style

The design system is anchored in the principles of **Modern Healthcare Minimalism**. It prioritizes cognitive ease for users who may be experiencing health-related stress, employing a calm, clinical, yet approachable aesthetic. The interface is characterized by a "soft-utilitarian" feel—combining the precision of medical software with the warmth of a consumer wellness app.

The primary design movement is **Corporate Modern with a Card-Based Architecture**. By utilizing high-quality whitespace and a strictly regulated grid, the system ensures that complex medical data remains legible and non-threatening. Subtle transitions and a focus on "safe" interactions create a trustworthy environment for managing sensitive personal health information.

## Colors

The palette is strategically curated to evoke stability and vitality. The **Primary Blue** (#2563EB) serves as the anchor for action and reliability, while the **Secondary Teal** (#14B8A6) introduces a natural, healing energy often associated with modern clinical environments.

We utilize a "Surface-on-Background" strategy. The **Background** (#F8FAFC) is a very cool, bright grey that reduces glare compared to pure white, while **Surface** (#FFFFFF) is reserved for cards and interactive containers to create clear focal points. Semantic colors (Success, Warning, Error) follow standard medical conventions but are slightly desaturated to maintain the system's calm demeanor.

## Typography

This design system uses **Manrope** for the majority of the interface. Its modern, semi-geometric structure provides excellent legibility at various weights, making it ideal for both bold headlines and dense medical summaries. The slightly rounded terminals of Manrope contribute to the "friendly AI" narrative without sacrificing professional authority.

**Inter** is utilized for functional labels and small metadata to ensure maximum clarity in high-density data views, such as medical charts or lab values. Hierarchy is primarily established through weight and color (Text Primary vs. Text Secondary) rather than drastic size shifts, maintaining a steady visual rhythm.

## Layout & Spacing

The layout follows a **Fixed-Fluid Hybrid** model. On mobile, content follows a single-column fluid flow with 16px side margins. On desktop, the layout centers within a max-width container (1200px) using a 12-column grid.

We employ an 8px spatial system (with a 4px base increment) to ensure mathematical consistency. The "Card-First" approach means that almost all content is grouped into logical containers. These cards use a standard 20px internal padding to ensure content feels breathable and "touch-friendly" for all age groups. Vertical rhythm is maintained by a 12px gap between related items and a 32px gap between major content sections.

## Elevation & Depth

This design system avoids heavy shadows in favor of **Tonal Layers and Low-Contrast Outlines**. Depth is communicated through the contrast between the #F8FAFC background and the #FFFFFF surface cards.

- **Level 0 (Background):** #F8FAFC. The canvas.
- **Level 1 (Default Card):** White surface with a 1px border (#E2E8F0). No shadow.
- **Level 2 (Active/Floating):** White surface with a very soft, diffused shadow (Y: 4px, Blur: 12px, 4% opacity Primary Color).
- **Interactive States:** On hover or tap, cards should subtly "lift" using the Level 2 shadow or apply a subtle Primary-tinted border (#DBEAFE).

This "flat-plus" approach keeps the interface looking clean and modern while providing the necessary affordances for interactivity.

## Shapes

The shape language is defined by **pronounced, friendly radii**. A standard radius of 16px (`rounded-xl` equivalent in many frameworks) is applied to all primary cards and containers. This softened geometry counteracts the "cold" nature of medical data.

- **Primary Containers:** 16px (1.0rem)
- **Buttons & Inputs:** 12px (0.75rem)
- **Chips & Tags:** Pill-shaped (Full radius)
- **Selection Indicators:** 4px (0.25rem)

Consistency in roundedness is critical; no element should have a sharp 0px corner, ensuring the "calm and approachable" brand promise is felt in every UI detail.

## Components

### Buttons
- **Primary:** Solid #2563EB with white text. 12px rounded corners.
- **Secondary:** Surface white with #2563EB border and text.
- **Ghost:** No background, #64748B text, used for "Skip" or "Cancel" actions.
- **Large Touch Targets:** Minimum height of 48px for all buttons to ensure accessibility.

### Cards
Cards are the primary organizational unit. Every card must have a white background, 16px corner radius, and a 1px #E2E8F0 border. For "AI Insights," use a subtle gradient border or a Primary-colored "glow" on one edge to differentiate from standard medical data.

### Chips & Symptom Tags
Used for symptom entry and filtering.
- **Unselected:** Light grey background (#F1F5F9) with Text Secondary.
- **Selected:** Light Primary background (#DBEAFE) with Primary Color text and a "check" icon.

### Input Fields
Inputs use 12px rounded corners and a 1px border. On focus, the border transitions to Primary Blue with a 2px outer "ring" of 10% opacity blue. Placeholder text must be clearly distinguished from entered text using the Text Secondary color.

### Progress Indicators
For AI follow-ups and medical history timelines, use a "Stepped" indicator. Completed steps are Secondary Teal (#14B8A6), current steps are Primary Blue, and upcoming steps are Neutral Grey.