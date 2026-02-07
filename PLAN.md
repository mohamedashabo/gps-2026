# GPS Website Build Plan

**Project:** Global Property Showcase 2026
**Location:** Orlando, FL  
**Date:** August 2026
**Tech Stack:** React + TypeScript + Vite + Tailwind CSS

---

## Design System

### Colors
- `gps-gold`: #C2A769 (primary accent)
- `gps-gold-light`: #D4B87A
- `gps-gold-dark`: #A0864B
- `gps-black`: #111111 (background)
- `gps-black-rich`: #0A0A0A
- `gps-white`: #F5F5F5
- `gps-gray-dark`: #1A1A1A

### Typography
- **Headings:** Playfair Display (serif)
- **Body:** Inter (sans-serif)
- Style: Luxury, editorial, high-end real estate

### UI Patterns
- Gold accents on dark backgrounds
- Uppercase tracking for labels
- Subtle animations (fade-in, slow zoom)
- Glass morphism for overlays (backdrop-blur)

---

## Phase 1: Housekeeping (PRIORITY)

### 1.1 Clean index.css
- Remove all Vite default styles
- Add Tailwind directives only
- Import Google Fonts (Playfair Display, Inter)

### 1.2 Update index.html
- Add Google Fonts preconnect
- Update title and meta tags

### 1.3 Add placeholder hero image
- Create a dark gradient placeholder or use a free stock image
- Save to `/public/assets/hero-bg.jpg`

---

## Phase 2: Page Content

### 2.1 About Page (`/about`)
**Sections:**
1. **Hero Banner** - "The Vision Behind GPS"
2. **Mission Statement** - Why this event matters
3. **Event Stats** - 200+ exhibitors, 15,000 visitors, 50+ countries
4. **Team/Leadership** - Placeholder for organizers
5. **Timeline** - Key milestones leading to Aug 2026

### 2.2 Exhibit Page (`/exhibit`)
**Sections:**
1. **Hero** - "Showcase Your Vision to the World"
2. **Why Exhibit** - Benefits, exposure, ROI
3. **Booth Packages** - Gold, Platinum, Diamond tiers
4. **Floor Plan** - Placeholder for venue map
5. **CTA** - "Apply for Exhibition Space"

### 2.3 Sponsorship Page (`/sponsorship`)
**Sections:**
1. **Hero** - "Partner with Excellence"
2. **Sponsorship Tiers** - Title, Platinum, Gold, Silver
3. **Benefits Grid** - Logo placement, speaking slots, VIP access
4. **Past Partners** - Logos (placeholders)
5. **CTA** - "Become a Sponsor"

### 2.4 Visitors Page (`/visitors`)
**Sections:**
1. **Hero** - "Discover Opportunities Worldwide"
2. **Who Should Attend** - Investors, HNWI, family offices
3. **What to Expect** - Networking, deals, exclusivity
4. **VIP Benefits** - Concierge, private viewings
5. **CTA** - "Register as VIP Visitor"

### 2.5 Partners Page (`/partners`)
**Sections:**
1. **Hero** - "Our Strategic Partners"
2. **Partner Grid** - Logos organized by tier
3. **Partner Testimonials** - Quotes (placeholders)
4. **CTA** - "Become a Partner"

### 2.6 Media Page (`/media`)
**Sections:**
1. **Hero** - "Press & Media"
2. **Press Releases** - List of announcements
3. **Media Kit Download** - Brand assets, logos
4. **Press Contact** - Email, phone
5. **Gallery** - Event photos (placeholders for 2026)

### 2.7 Blog/News Page (`/blog`)
**Sections:**
1. **Hero** - "Latest News"
2. **Featured Article** - Large card
3. **Article Grid** - 3-column layout
4. **Categories** - Industry, Event Updates, Insights

### 2.8 Contact Page (`/contact`)
**Sections:**
1. **Hero** - "Get in Touch"
2. **Contact Form** - Name, email, subject, message
3. **Contact Info** - Email, phone, address
4. **Map** - Orlando venue location (embed or placeholder)
5. **Social Links**

---

## Phase 3: Components to Build

### Reusable Components
1. `SectionHeader.tsx` - Consistent heading + subtext
2. `CTAButton.tsx` - Primary/secondary button variants
3. `StatCard.tsx` - Number + label (for stats sections)
4. `TierCard.tsx` - Pricing/package cards
5. `TestimonialCard.tsx` - Quote + author
6. `ArticleCard.tsx` - Blog preview card
7. `PartnerLogo.tsx` - Logo display with hover effect
8. `ContactForm.tsx` - Form with validation

---

## Phase 4: Polish & Assets

### 4.1 Animations
- Framer Motion for page transitions
- Scroll-triggered fade-ins
- Hover effects on cards

### 4.2 Assets Needed
- Hero background image (dark cityscape/skyline)
- Partner logos (use placeholders initially)
- Icon set (Lucide already installed)

### 4.3 SEO
- Meta tags per page
- Open Graph images
- Structured data for event

---

## Execution Order

1. **Phase 1** - Housekeeping (clean CSS, fonts, hero image)
2. **Components** - Build reusable components first
3. **About** - Foundation story
4. **Exhibit** - Revenue driver #1
5. **Visitors** - Revenue driver #2
6. **Sponsorship** - Revenue driver #3
7. **Contact** - Lead capture
8. **Partners** - Social proof
9. **Media** - Press kit
10. **Blog** - Content hub (can be minimal initially)

---

## Notes

- Mobile-first responsive design
- All forms should have client-side validation
- Use placeholder data that's easy to swap later
- Maintain luxury/premium aesthetic throughout
- Target: Fully functional site ready for stakeholder review
