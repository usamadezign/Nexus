## Comprehensive Project Structure Overview

### Digital Marketing Agency Website - NexusDigital

A luxury, award-winning digital marketing agency website built with Modelence framework featuring premium black and gold aesthetics.

## Tech Stack
- **Framework**: Modelence (Full-stack TypeScript)
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS with luxury theme utilities
- **Icons**: Lucide React
- **Fonts**: Inter (sans), Playfair Display (display), Cormorant Garamond (luxury)

## Features Implemented

### Luxury Design System (Black & Gold Theme)
- **Color Palette**:
  - Primary: Black (#050505, #0a0a0a, #0d0d0d)
  - Accent: Gold (#d4af37, with gradient from #d4af37 to #f4e4bc)
  - Secondary: Champagne (#f7e7ce), Platinum (#e5e4e2)
- **Glassmorphism**: glass-luxury, glass-gold, glass-card with gold borders
- **Gold gradient text**: .text-gold-gradient with shimmer animation
- **Diamond-shaped icons**: Rotated squares with gold borders
- **Gold borders on hover**: Animated top borders on cards
- **Corner accent decorations**: Gold border corners on cards
- **Number watermarks**: Large faded numbers on cards (01, 02, etc.)
- **Custom shadows**: shadow-luxury, shadow-gold, shadow-gold-glow
- **Custom animations**: glow-gold, shimmer, particle, sparkle, line-grow
- Responsive design for all screen sizes

### 13 Luxury Sections
1. **Navigation** - Diamond logo, gold accent line on scroll, glass-luxury background
2. **Hero** - Gold particles, luxury decorations (rotating diamond frame, floating gold elements), animated counters, staggered text reveal
3. **Services** - Diamond-shaped icons, numbered cards (01-08), gold top border animation on hover
4. **Stats** - Animated gold gradient counters, diamond icon containers, number watermarks
5. **About** - 15 years visual, floating stats cards with gold borders, diamond decorations, timeline with gold diamonds
6. **Portfolio** - Filterable case studies with gold category filters, hover stats reveal, numbered projects
7. **Testimonials** - Gold diamond quote icon, star ratings, diamond-style navigation dots
8. **Team** - 8 team members with diamond avatar frames, gold social links on hover
9. **Pricing** - Crown badge for popular tier, gold toggle switch, diamond feature bullets
10. **FAQ** - Gold diamond markers, animated expand with gold background, rotated plus icons
11. **Blog** - Featured post with large number watermark, gold category badges
12. **Contact** - Diamond icon containers, gold form focus states, success diamond animation
13. **Footer** - Diamond logo, gold newsletter section, square gold social buttons

### SEO Implementation
- SEOHead component with comprehensive meta tags
- Open Graph tags for social sharing
- Twitter Card meta tags
- JSON-LD structured data for Organization
- Proper semantic HTML structure
- Accessibility considerations

## File Structure
```
src/client/
├── components/
│   ├── landing/
│   │   ├── index.ts (barrel export)
│   │   ├── Navigation.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── PortfolioSection.tsx
│   │   ├── TeamSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── PricingSection.tsx
│   │   ├── FAQSection.tsx
│   │   ├── BlogSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   └── SEOHead.tsx
├── pages/
│   └── HomePage.tsx
└── index.css (comprehensive CSS with utilities)
```

## Dependencies Added
- framer-motion: Animation library

## Customization Notes
- Brand name: "NexusDigital" - change in components and SEOHead
- Colors: Defined in tailwind.config.js (black, gold, champagne, platinum)
- Contact info: Update in Footer.tsx and ContactSection.tsx
- Social links: Update in Footer.tsx and TeamSection.tsx

## Key CSS Classes
- `.glass-luxury` - Premium glassmorphism with gold border
- `.btn-primary` - Gold gradient button with shimmer effect
- `.text-gold-gradient` - Animated gold gradient text
- `.service-card` - Card with gold top border on hover
- `.line-gold` - Thin gold decorative line

## Design Philosophy
- Award-winning, luxury aesthetic
- Consistent black (#050505) backgrounds across all sections
- Gold (#d4af37) as primary accent color
- Diamond shapes as recurring visual motif
- Numbered elements for sophistication
- Minimal, clean typography with Playfair Display for headlines
