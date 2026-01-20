# 🚀 New Client Checklist

Use this checklist when starting a new landing page project.

## Setup (5 min)

- [ ] Run `./new-client.sh client-name` or copy boilerplate manually
- [ ] Update `package.json` name field
- [ ] Initialize git: `git init && git add . && git commit -m "Initial commit"`

## Branding (10 min)

Edit `src/config/site.ts`:

- [ ] `name` - Client's brand name
- [ ] `tagline` - Short tagline
- [ ] `email` - Contact email
- [ ] `phone` - Phone number (optional)
- [ ] `social` - Social media links (remove unused)
- [ ] `seo.title` - Page title for search
- [ ] `seo.description` - Meta description

## Content (20 min)

### Hero (`src/content/hero/main.yaml`)
- [ ] Badge text
- [ ] Heading
- [ ] Subheading  
- [ ] CTA button text and links

### Features (`src/content/features/main.yaml`)
- [ ] Section title
- [ ] 6 features with icons, titles, descriptions

### Testimonials (`src/content/testimonials/*.yaml`)
- [ ] Add 3 testimonial files (one per customer)
- [ ] Include name, role, company, content, rating

### Pricing (`src/content/pricing/main.yaml`)
- [ ] 3 pricing tiers
- [ ] Mark one as `featured: true`
- [ ] Update features list for each tier

### FAQ (`src/content/faq/main.yaml`)
- [ ] 5-6 common questions
- [ ] Clear, helpful answers

### CTA (`src/content/cta/main.yaml`)
- [ ] Final call-to-action heading
- [ ] Subheading
- [ ] Button text and links

## Assets (10 min)

Add to `public/` folder:

- [ ] `logo.svg` - Client logo
- [ ] `favicon.svg` - Browser icon
- [ ] `og-image.png` - Social share image (1200x630)
- [ ] `images/` - Any additional images

## Colors (Optional)

Edit `src/styles/globals.css` CSS variables:

- [ ] `--primary` - Main brand color
- [ ] `--secondary` - Secondary color
- [ ] Other variables as needed

## Final Steps

- [ ] Run `npm run dev` and review all sections
- [ ] Check mobile responsiveness
- [ ] Verify all links work
- [ ] Run `npm run build` to check for errors
- [ ] Deploy: `npm run deploy`

## Post-Launch

- [ ] Set up analytics (Google Analytics / Plausible)
- [ ] Configure contact form backend
- [ ] Set up domain and SSL
- [ ] Test site speed with PageSpeed Insights

---

Pro tip: Keep this checklist open while you work through each client project!
