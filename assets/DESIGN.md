---
name: Academic Modernist
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daea'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eefe'
  surface-container-high: '#e2e8f8'
  surface-container-highest: '#dce2f3'
  on-surface: '#151c27'
  on-surface-variant: '#474650'
  inverse-surface: '#2a313d'
  inverse-on-surface: '#ebf1ff'
  outline: '#777682'
  outline-variant: '#c8c5d2'
  surface-tint: '#5756a0'
  primary: '#46458d'
  on-primary: '#ffffff'
  primary-container: '#5e5da7'
  on-primary-container: '#e3e0ff'
  inverse-primary: '#c2c1ff'
  secondary: '#565b86'
  on-secondary: '#ffffff'
  secondary-container: '#caceff'
  on-secondary-container: '#525781'
  tertiary: '#4b4d51'
  on-tertiary: '#ffffff'
  tertiary-container: '#636569'
  on-tertiary-container: '#e2e3e8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c2c1ff'
  on-primary-fixed: '#120c59'
  on-primary-fixed-variant: '#3f3e86'
  secondary-fixed: '#dfe0ff'
  secondary-fixed-dim: '#bfc3f4'
  on-secondary-fixed: '#13183f'
  on-secondary-fixed-variant: '#3f446d'
  tertiary-fixed: '#e1e2e7'
  tertiary-fixed-dim: '#c5c6cb'
  on-tertiary-fixed: '#191c1f'
  on-tertiary-fixed-variant: '#44474b'
  background: '#f9f9ff'
  on-background: '#151c27'
  surface-variant: '#dce2f3'
typography:
  headline-xl:
    fontFamily: Libre Caslon Text
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
  headline-lg:
    fontFamily: Libre Caslon Text
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Libre Caslon Text
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  headline-lg-mobile:
    fontFamily: Libre Caslon Text
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  container-max: 1280px
---

## Brand & Style

This design system blends the intellectual authority of a traditional Learning Management System with the breezy, accessible aesthetic of modern consumer tech. The brand personality is "The Empathetic Scholar"—authoritative yet approachable, structured yet fluid.

The visual style is **Corporate Modern** with a lean toward **Minimalism**. It utilizes expansive white space, a refined scholarly serif for hierarchy, and soft, rounded UI elements to reduce the cognitive friction often associated with educational platforms. The goal is to evoke a sense of focused calm and digital premium.

## Colors

The palette is derived from the deep purples and muted indigos of the reference material.
- **Primary:** A soft iris purple used for key actions, progress indicators, and active states.
- **Secondary:** A deep navy-indigo used for scholarly headers and primary text to ensure high contrast and readability.
- **Surface:** A very light, airy blue-grey (#F8FAFC) is used for the background to keep the interface feeling open.
- **Container:** A subtle off-white/light grey for input fields and cards to create soft layering without heavy borders.

## Typography

This design system employs a high-contrast typographic pairing. **Libre Caslon Text** provides a scholarly, editorial feel for headings, connecting the product to its academic roots. **Plus Jakarta Sans** is used for all functional UI elements, body text, and labels, offering a friendly and modern contrast that ensures legibility in dense learning environments. 

Headlines use the secondary navy color to maintain a "printed" feel, while body text uses a slightly softened dark grey to reduce eye strain during long reading sessions.

## Layout & Spacing

The design system utilizes a **Fixed Grid** model for desktop to maintain the "bookish" structure of the content, transitioning to a fluid layout for mobile devices.

- **Desktop:** 12-column grid with a 1280px max-width container. 24px gutters provide ample breathing room between learning modules.
- **Mobile:** Single column with 20px side margins. 
- **Rhythm:** An 8px linear scale is used for all internal component padding and margins, ensuring a consistent vertical rhythm.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** and extremely **Ambient Shadows**. Surfaces do not "hover" aggressively; instead, they sit subtly above the background.

- **Level 0 (Background):** Light, airy surface tint (#F8FAFC).
- **Level 1 (Cards/Inputs):** Pure white or ultra-light grey (#F3F4F9) with a 1px soft border (#E2E8F0).
- **Shadows:** Only used on primary action elements or floating modals. Shadows are tinted with the primary purple color at 5-10% opacity, creating a "glow" rather than a dark silhouette.

## Shapes

The shape language is consistently **Rounded**. By using a 0.5rem (8px) base radius, the UI feels soft and modern, counteracting the sharp, traditional nature of the serif typography. 

Buttons and input fields share this radius to create a cohesive "pill-adjacent" feel without being fully circular, which maintains a professional tone suitable for an LMS.

## Components

- **Buttons:** Primary buttons use the iris purple background with white text and a 0.5rem radius. Secondary buttons should be "Ghost" style with a primary-colored border.
- **Input Fields:** Large, 48px-56px height fields with a light grey background (#F3F4F9) and no border in the default state. Focus states should introduce a 2px primary purple border.
- **Cards:** White backgrounds with a subtle 1px border. Avoid heavy drop shadows; use "Elevation Level 1" logic.
- **Chips:** Highly rounded (pill-shaped) with low-saturation versions of the primary/secondary colors to categorize course topics.
- **Progress Bars:** Use the primary purple for the fill and a very light version of the same hue for the track, avoiding high-contrast black/grey tracks.