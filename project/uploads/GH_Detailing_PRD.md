# Product Requirements Document
## G&H Detailing — Website v1.0

**Prepared by:** Greyson H.  
**Date:** June 2026  
**Status:** Draft  
**Version:** 1.0

---

## 1. Project Overview

G&H Detailing is a mobile car detailing business serving Wilmington, NC and the surrounding areas including Leland and Wrightsville Beach. The business is co-owned and operated by two high school entrepreneurs who provide professional-grade detailing services at customers' homes or workplaces.

This website is being designed and developed as a portfolio project by the developer, who also co-owns the business. As such, this site needs to perform two jobs: serve as a real, functional business asset for G&H Detailing, and demonstrate professional-level web design and development capability for a client-facing portfolio.

---

## 2. Goals

### Primary Goal
**Showcase work.** The site should lead with the quality of G&H's detailing results. Visitors should immediately understand what the business does and be impressed by the visual proof of the work before they read a single word of copy.

### Secondary Goal
**Generate leads.** Every page should make it easy for an interested visitor to take the next step — filling out the contact form to request a booking.

### Portfolio Goal
**Demonstrate capability.** The design and code should reflect the developer's ability to deliver polished, responsive, client-ready websites. This includes thoughtful use of a design system, clean component architecture, and deployment via a professional workflow (GitHub → Netlify).

---

## 3. Success Metrics

| Metric | Target |
|---|---|
| Contact form submissions | Primary conversion event — tracked via form analytics |
| Gallery engagement | Visitors spend time on gallery page (scroll depth > 75%) |
| Mobile usability | Full functionality on all screen sizes (375px and up) |
| Page load speed | Lighthouse performance score ≥ 90 |
| Portfolio impression | Site is presentable as a client case study |

---

## 4. Target Audience

**Primary:** Car owners in Wilmington, Leland, and Wrightsville Beach, NC who want their vehicle detailed without having to visit a shop.

**Demographics:**
- Ages 18–55
- Values convenience and quality
- Likely finding the business through Instagram, word of mouth, or Google search

**Needs:**
- Quickly understand what services are offered and at what price
- See real results before committing
- Have an easy way to reach out and book

---

## 5. Site Map

```
Home (/)
├── Hero — headline, CTA button → Contact
├── Services preview (3-card summary)
├── Gallery teaser (3–4 featured photos) → full Gallery
├── Testimonials strip
└── Footer

Gallery (/gallery)
├── Before/After photo grid
└── Filter by service type (optional, v2)

Services (/services)
├── Service cards with descriptions and pricing
└── CTA → Contact

About (/about)
├── Who we are
├── Why mobile detailing
└── Service area map/list

Contact (/contact)
└── Inquiry form (name, email, phone, vehicle type, service interest, message)
```

---

## 6. Page-by-Page Requirements

### 6.1 Home (`/`)

**Purpose:** First impression. Communicate quality, build trust, drive to contact.

| Section | Requirements |
|---|---|
| Hero | Full-width, visually striking. Headline communicating the core value prop. Single primary CTA: "Get a Quote" linking to `/contact`. |
| Services Preview | Three cards highlighting the main service tiers (e.g., Exterior, Interior, Full Detail). Each links to `/services`. |
| Gallery Teaser | 3–4 of the best before/after photos, treated as a visual anchor. Link to full gallery. |
| Testimonials | Horizontal strip or card layout with 3–5 short customer reviews. Star rating display. |
| Footer | Business name, service area, phone `(910) 746-2254`, email, Instagram `@gh.detailing910`, TikTok `@gh.detailing910` |

---

### 6.2 Gallery (`/gallery`)

**Purpose:** The most important page. Prove the quality of the work visually.

| Requirement | Detail |
|---|---|
| Before/After format | Side-by-side or slider comparison layout for each job |
| Grid layout | Masonry or uniform grid, minimum 6 image pairs at launch |
| Cloudinary integration | All images hosted and optimized via Cloudinary for fast load |
| Placeholder content | Real customer photos will be added post-launch; stock/placeholder imagery used for v1 |
| Mobile behavior | Grid collapses gracefully to single column on mobile |
| Lightbox | Clicking a photo opens a full-screen view |

---

### 6.3 Services (`/services`)

**Purpose:** Clearly communicate what's offered and what it costs.

| Requirement | Detail |
|---|---|
| Service tiers | At minimum: Exterior Wash & Detail, Interior Detail, Full Detail Package |
| Pricing display | Listed per tier; note that exact pricing may vary and encourage contact |
| Add-ons section | Optional section for extras (e.g., clay bar treatment, engine bay cleaning, ceramic coating) |
| CTA | Each service card should have a "Book This" button linking to `/contact` with the service pre-selected or noted in the message |

**Pricing tiers:**

| Service | Price | Description |
|---|---|---|
| Exterior Detail | $60 | Full exterior wash, dry, and detail |
| Interior Detail | $80 | Full interior vacuum, wipe-down, and detail |
| Exterior + Interior | $120 | Both exterior and interior — base combo package |
| Full Detail | $200 | Comprehensive, in-depth detailing of both interior and exterior |

---

### 6.4 About (`/about`)

**Purpose:** Build trust and personal connection. This is a small, local business — the human element matters.

| Requirement | Detail |
|---|---|
| Who we are | Short intro to the two co-owners. Keep it genuine and personal. |
| Why mobile | Explain the convenience factor — we come to you |
| Service area | List of cities/towns served: Wilmington, Leland, Wrightsville Beach, and surrounding areas |
| Photo | Optional: photo of the team or the setup (placeholder OK for v1) |

---

### 6.5 Contact (`/contact`)

**Purpose:** Capture leads. This is the conversion endpoint for the whole site.

**Form fields:**
- Full Name (required)
- Email (required)
- Phone Number (optional)
- Vehicle Year, Make & Model (required)
- Service Interested In (dropdown: Exterior, Interior, Full Detail, Not Sure)
- Preferred Date Range (optional)
- Additional Notes / Message (optional)
- Submit button: "Send Request"

**Submission handling:**
- Form handled via Google Apps Script (POST to sheet + email notification to `gh.detailing910@gmail.com`)
- On success: show confirmation message inline ("We'll be in touch within 24 hours.")
- On failure: show error message with fallback — `gh.detailing910@gmail.com`

---

## 7. Design System

### Color Palette

Derived directly from the G&H Detailing logo.

| Name | Hex | Usage |
|---|---|---|
| Navy | `#1C2F5E` | Primary text, nav bar, footer background |
| Ocean | `#3A5FA0` | Section accents, card borders, active states |
| Sky | `#7AADD4` | Hover states, secondary highlights |
| Foam | `#EBF2F9` | Light section backgrounds, card fills |
| White | `#FFFFFF` | Primary background, text on dark |
| Charcoal | `#2C2C2C` | Body text on light backgrounds |

### Typography

| Role | Font | Usage |
|---|---|---|
| Display | Oswald (Bold) | Page titles, hero headline, section headers |
| Body | Inter (Regular/Medium) | Paragraphs, card text, form labels |
| Accent / Label | Inter (SemiBold, tracked) | Service tags, nav links, button text |

### Logo Usage

- Logo must appear in the nav bar (white or full-color version depending on nav background)
- Minimum clear space: equal to the height of the "G" in the wordmark on all sides
- Do not stretch, recolor, or apply effects to the logo

### Spacing & Layout

- Max content width: 1200px, centered
- Section padding: 80px vertical on desktop, 48px on mobile
- Grid: 12-column, 24px gutters
- Border radius: 8px on cards, 4px on buttons

### Component Notes

- **Buttons:** Two variants — Primary (Navy fill, white text) and Secondary (Navy outline, navy text)
- **Cards:** White background, subtle box-shadow, 8px radius, `#EBF2F9` accent border-left on hover
- **Nav:** Sticky, navy background, logo left, links right. Collapses to hamburger on mobile.

---

## 8. Tech Stack

| Layer | Tool |
|---|---|
| Framework | React (Vite) |
| Styling | CSS Modules or Tailwind CSS |
| Media hosting | Cloudinary |
| Form backend | Google Apps Script |
| Version control | GitHub |
| Hosting / Deployment | Netlify (auto-deploy from `main` branch) |
| Custom domain | TBD (e.g., `ghdetailing.com`) |

### Deployment Notes
- Netlify environment variables used for any API keys or form endpoints
- Deploy previews enabled for all pull requests
- `main` branch = production; `dev` branch = staging

---

## 9. Content Requirements

| Page | Content Needed | Status |
|---|---|---|
| Home hero | Headline copy, subheadline, hero background image | Draft needed |
| Gallery | Before/after photo pairs (min. 6) | Placeholder for v1 |
| Services | Final service names, descriptions, pricing | TBD with business |
| About | Bio copy for both co-owners, service area list | Draft needed |
| Testimonials | 3–5 real customer quotes with first name + city | TBD with business |
| Footer | Business name, phone `(910) 746-2254`, email `gh.detailing910@gmail.com`, Instagram `@gh.detailing910`, TikTok `@gh.detailing910`, service area | Ready |

---

## 10. Out of Scope — v1

The following features are intentionally excluded from the initial launch and may be considered for a future version:

- Online payment / deposit collection
- Appointment scheduling calendar (e.g., Calendly embed)
- User accounts or booking history
- Blog or content marketing
- Google Maps API integration (beyond a static service area list)
- Gallery filter by service type
- Live chat widget

---

## 11. Timeline (Estimated)

| Phase | Tasks | Est. Duration |
|---|---|---|
| Design | Wireframes, design system finalization, component mockups | 1 week |
| Development | Component build-out, page routing, Cloudinary setup | 1.5 weeks |
| Integration | Form backend (Apps Script), Cloudinary images, Netlify deploy | 3 days |
| QA & Polish | Cross-browser testing, mobile QA, Lighthouse audit, copy review | 3 days |
| Launch | DNS setup, custom domain, go-live | 1 day |

**Target launch:** ~3.5 weeks from kickoff

---

## 12. Open Questions

1. ~~What is the final list of services and confirmed pricing?~~ ✅ Resolved — see Section 6.3
2. ~~Are any real before/after photos available?~~ ✅ Resolved — v1 uses placeholders; real photos to be swapped in post-launch
3. ~~What contact email/phone should the form notify and display publicly?~~ ✅ Resolved — `gh.detailing910@gmail.com` / `(910) 746-2254`
4. ~~Is there an existing Instagram account to link?~~ ✅ Resolved — `@gh.detailing910` (Instagram + TikTok)
5. Has a domain name been purchased or decided on? — **Pending**
6. Are there bios or a short "About Us" story for the co-owners to use on the About page?
7. Should the phone number be publicly displayed on the site, or contact form only?

---

*This document is a living reference for the G&H Detailing website project. It should be updated as decisions are made on open questions, and referenced throughout design and development to ensure the final product meets its stated goals.*
