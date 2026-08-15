# Onaopemipo Oluborode — Portfolio Website

## Overview
A bespoke, high-craft personal portfolio website for Onaopemipo Oluborode (Senior Solutions Engineer, Full-Stack & AI Systems Architect). Inspired by top-tier editorial design aesthetics (dynamic theme transitions, fluid Lenis momentum scrolling, GSAP micro-animations, noise/film grain texture, interactive project tables with hover image reveals, and rich case study slide-over modals).

## Stack
- **Structure & Markup:** Semantic HTML5
- **Styling:** Vanilla CSS3 with fluid clamp typography scale, CSS custom properties, and procedural SVG noise texture overlay
- **Animations & Interactions:** GSAP 3.12 + ScrollTrigger, Lenis Smooth Scroll
- **Icons & Graphics:** Clean inline SVGs
- **Deployment:** Static hosting (Vercel, GitHub Pages, Netlify, Cloudflare Pages)

## Project Structure
```
Ope's Portfolio/
├── index.html                  # Main application structure & modal components
├── style.css                   # Complete design system tokens, typography, layouts & animations
├── script.js                   # Lenis scroll, GSAP animations, dynamic background transitions, cursor, modals
├── assets/                     # Icons, project images & previews
├── GEMINI.md                   # Project documentation & conventions
└── project_history.md          # Session changelog
```

## Conventions
- Fluid typography using `clamp()` scaled for standard (1440px) to ultra-wide (2160px) viewports.
- Non-destructive procedural grain/noise overlay using SVG `feTurbulence` with `mix-blend-mode: overlay`.
- Accessible modals with keyboard navigation (`Esc` to close), focus trap, and body scroll lock.
- Zero bulky external frameworks — ultra-fast loading, lightweight, vanilla implementation.

## Current State
- **Status:** Initializing project & extracting resume data.
- **Branch:** main
- **Next Priority:** Build the complete portfolio with interactive case study modals and animations.
