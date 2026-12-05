# Decoevent Website — Project Brief for Claude

## 1. Project overview

Build a polished, complete, responsive website for **Decoevent**, an interior fit-out and full-work contracting company.

The website should present Decoevent as a reliable provider of end-to-end interior and renovation work, with clear service information, strong project imagery, and easy ways for potential customers to request a consultation or quotation.

**Company name:** Decoevent  
**Contact phone:** +971 58 223 5658  
**Primary contact action:** Call or WhatsApp the company using the phone number above.

Do not invent an email address, office address, trade licence, years in business, certifications, awards, customer reviews, project statistics, or client names. Use editable placeholders wherever company information or real project details have not been supplied.

## 2. Main services

Present these core services clearly:

1. **Electrical works** — electrical installation, lighting, wiring, switches, sockets, and related fit-out work. Describe the scope as subject to the company's actual offering and applicable approvals.
2. **Gypsum works** — gypsum ceilings, partitions, bulkheads, decorative ceiling details, and related installations.
3. **Fabrication works** — custom metal fabrication and installation for interior and fit-out requirements. Keep examples editable until the company confirms its exact fabrication capabilities.
4. **Tile works** — floor and wall tiling, tile replacement, finishing, and related installation.

Position Decoevent as a provider for coordinated interior works across these trades. Do not claim that it provides architecture, engineering consultancy, HVAC, plumbing, joinery, painting, or other services unless the owner confirms them.

## 3. Website goals

- Explain what Decoevent does within a few seconds of landing on the site.
- Make the four core service categories easy to discover.
- Build confidence through a professional visual presentation and genuine project photographs.
- Encourage visitors to call or WhatsApp for an enquiry, site visit, or quotation.
- Work smoothly on desktop, tablet, and mobile.
- Make company content, service descriptions, project entries, contact details, and calls to action easy to update.

## 4. Suggested page structure

Create a complete one-page website unless the existing project structure or owner requests multiple pages.

### Header and navigation
- Decoevent wordmark or supplied logo.
- Navigation links: Home, About, Services, Projects, Contact.
- A visible “Get a Quote” or “Contact Us” CTA.
- Mobile navigation with accessible open/close behavior.
- Navigation links should scroll to real sections.

### Hero
- Strong interior-design / fit-out visual with a clear headline, for example:
  **“Complete Interior Works. Thoughtfully Delivered.”**
- Supporting copy should communicate the four confirmed service areas without making unsupported claims.
- Primary CTA: “Contact Us”.
- Secondary CTA: “Explore Services”.
- Use a real supplied image where available. If no project imagery is supplied, use a clearly replaceable, appropriately licensed placeholder image.

### About Decoevent
- Briefly introduce Decoevent as an interior works and fit-out service provider.
- Emphasize coordination, workmanship, finishing, and communication without making unverified claims.
- Keep the copy concise and editable.
- Do not invent the company's founding story, location, team size, or experience.

### Services
Create four visually distinct service cards or sections:
- Electrical Works
- Gypsum Works
- Fabrication Works
- Tile Works

Each service should have:
- A relevant image or consistent icon.
- A concise description.
- A “Enquire Now” link that opens WhatsApp with a prefilled enquiry mentioning that service.

### Projects / Gallery
- Build a responsive project gallery with editable project data.
- Use only supplied, approved, or properly licensed images.
- Do not present stock imagery as completed Decoevent projects.
- If real project images are not yet available, label entries as sample imagery / placeholders in the source and make replacement straightforward.
- Provide useful alt text and an optional project category filter only if it improves usability.

### Why choose Decoevent
Use grounded, non-inflated points such as:
- Multiple interior-work categories under one service provider.
- Clear communication and enquiry process.
- Attention to installation and finishing details.

Avoid guarantees, superlatives, and claims that have not been confirmed by the company.

### Contact section
Include:
- Phone: **058 223 5658**
- Click-to-call link: `tel:+971582235658`
- WhatsApp link: `https://wa.me/971582235658`
- A contact form with name, phone, service required, and message fields.
- Clear validation, accessible labels, and a success/error state.

Unless a backend or form service is configured, do not pretend that a form submission has been delivered. In that case, either:
1. make the form open WhatsApp with the entered details, or
2. clearly mark the form integration as pending and document how to connect it.

### About the developer
Add a small, professional “Website developed by” credit near the footer. It should identify:

**Mohamed Shehin P.M**  
iOS and Flutter Developer | Mobile App Developer  
11+ years of experience building and shipping production mobile applications.  
Skills include Swift, SwiftUI, Flutter, Dart, REST API integration, Supabase, and payment gateway integration.  
Portfolio: https://shehin369.github.io/portfolio/

Use a normal text link for the portfolio. Do not imply that Mohamed is a Decoevent employee, owner, or interior-work specialist. This is a developer credit only.

### Footer
- Decoevent name / logo.
- Short service summary.
- Navigation links.
- Phone and WhatsApp contact links.
- Developer credit and portfolio link.
- Copyright year should be generated dynamically if the project supports it.

## 5. Visual direction

Aim for a premium, contemporary interior-fit-out aesthetic:
- Spacious editorial layouts and clear visual hierarchy.
- Architectural photography: finished interiors, ceilings, lighting, tile details, and fabrication details.
- Neutral base palette such as warm white, charcoal, sand, and muted stone, with one restrained accent color.
- Strong readable typography; use a display font for headings and a highly legible body font.
- Subtle transitions and hover states; avoid excessive animation.
- Consistent image ratios, card spacing, border radii, and button styles.
- The design should feel like a real contracting / interior works business, not a generic software landing page.

Use the logo file `logo.PNG` from the project root. Preserve its aspect ratio and inspect its actual appearance before deciding whether it needs a light or dark background. Do not redraw or replace the supplied logo unless explicitly requested.

## 6. Technical and implementation requirements

- First inspect the existing repository, framework, package scripts, and assets. Extend the existing setup rather than replacing it unnecessarily.
- Build reusable components for the header, hero, service cards, project gallery, contact section, and footer.
- Keep company details and repeated content in a central configuration/data file where practical.
- Use semantic HTML and accessible landmarks.
- Ensure keyboard navigation, visible focus states, meaningful image alt text, and sufficient color contrast.
- Use responsive layouts and test narrow mobile widths, not just desktop.
- Optimize images and lazy-load below-the-fold media.
- Avoid unnecessary dependencies and avoid hardcoding secrets.
- Use proper page title, description, favicon where available, and social sharing metadata.
- Add `mailto:` or map links only when verified company details are supplied.
- Ensure all CTAs work. No dead buttons or placeholder links in the finished site.
- Do not embed another website in an iframe as a substitute for building the site.

## 7. Content and trust rules

- Do not fabricate testimonials, ratings, completed projects, client logos, certifications, guarantees, prices, or company history.
- Do not state that Decoevent is licensed, insured, approved, or certified unless supporting details are provided.
- Clearly distinguish genuine company project photos from stock / sample imagery.
- Keep unknown facts as editable placeholders and flag them for the owner.
- Use clear, natural English. Avoid keyword stuffing.

## 8. Build and verification workflow

1. Inspect the repository and identify its framework and run commands.
2. Inspect `logo.PNG` in the project root and use it in the header/footer.
3. Review available images and determine which are genuine company assets.
4. Implement the complete responsive page and all sections.
5. Wire phone, WhatsApp, navigation, service enquiry, and contact form actions.
6. Run the project and resolve build/runtime errors.
7. Verify desktop, tablet, and mobile layouts.
8. Test keyboard navigation, form validation, all links, and reduced-motion preferences.
9. Check image loading, page performance, and browser console errors.
10. Summarize what was completed and list any company information or real images still required.

## 9. Completion criteria

The website is ready for review when:
- All required sections are present.
- Decoevent branding and the supplied logo are used correctly.
- All four services are represented.
- Phone and WhatsApp actions work.
- Contact Us and service enquiry actions work.
- Developer credit links to the supplied portfolio.
- Layout works on mobile and desktop.
- No unsupported company claims or fake testimonials/projects are presented.
- The project builds and runs without errors.
