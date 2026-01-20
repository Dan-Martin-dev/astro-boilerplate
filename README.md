# 🚀 Landing Page Boilerplate

A **production-ready Astro boilerplate** optimized for solo developers running a landing page business. Clone once, customize for each client, deploy in minutes.

## ⚡ Why This Stack?

| Problem | Solution |
|---------|----------|
| Clients want fast sites | Astro = zero JS by default |
| You need quick turnaround | Content collections = edit YAML, not code |
| Free hosting matters | Cloudflare Pages = unlimited bandwidth |
| Premium feel required | Lenis scroll + subtle animations |

## 🎯 Perfect For

- **Freelancers** building landing pages for clients
- **Agencies** needing a consistent starting point  
- **Solo devs** who want to ship fast without sacrificing quality

## 🏃 Quick Start

```bash
# Clone for a new client
./new-client.sh acme-corp

# Or manual setup
npm install
npm run dev
```

## 📁 Project Structure

```
src/
├── config/
│   └── site.ts          # 👈 EDIT THIS FIRST (branding, contact, SEO)
├── content/             # 👈 ALL CONTENT LIVES HERE (no code changes!)
│   ├── hero/main.yaml
│   ├── features/main.yaml
│   ├── pricing/main.yaml
│   ├── testimonials/    # One file per testimonial
│   ├── faq/main.yaml
│   └── cta/main.yaml
├── components/
│   ├── sections/        # Full page sections
│   └── ui/              # Reusable UI components
├── layouts/
│   └── BaseLayout.astro # SEO, analytics, global styles
└── pages/
    └── index.astro      # Main landing page
```

## 🔧 Per-Client Workflow

### 1. Create New Project
```bash
./new-client.sh client-name
cd ../client-name-landing
```

### 2. Configure Branding (5 min)
Edit `src/config/site.ts`:
```typescript
export const siteConfig = {
  name: "Client Brand",
  email: "hello@client.com",
  seo: {
    title: "Client - Professional Services",
    description: "...",
  },
  // ... social links, analytics, etc.
};
```

### 3. Update Content (10-15 min)
Edit YAML files in `src/content/`:

**Hero** (`hero/main.yaml`):
```yaml
badge: "🚀 Now Available"
heading: "Transform Your Business"
subheading: "Professional services that deliver results"
```

**Features** (`features/main.yaml`):
```yaml
features:
  - icon: "⚡"
    title: "Fast Delivery"
    description: "Get results in days, not weeks"
```

**Pricing** (`pricing/main.yaml`):
```yaml
plans:
  - name: "Starter"
    price: "$99"
    features: ["Feature 1", "Feature 2"]
```

### 4. Add Assets
```bash
public/
├── logo.svg
├── favicon.svg
├── og-image.png   # 1200x630 for social sharing
└── images/        # Client photos, etc.
```

### 5. Deploy
```bash
npm run build
npm run deploy   # Cloudflare Pages
```

## 🎨 Included Sections

| Section | File | Notes |
|---------|------|-------|
| Hero | `HeroStatic.astro` | Animated badge, heading, CTAs |
| Features | `Features.astro` | Icon grid, 6 features |
| Testimonials | `Testimonials.astro` | Star ratings, avatars |
| Pricing | `Pricing.astro` | 3-tier pricing table |
| FAQ | `FAQ.astro` | Accordion style |
| CTA | `CTA.astro` | Final call-to-action |
| Footer | `Footer.astro` | Links, legal, social |

## 🛠️ Customization Tips

### Adding a New Section
1. Create component in `src/components/sections/`
2. Add content schema in `src/content/config.ts`
3. Create YAML file in `src/content/your-section/`
4. Import in `src/pages/index.astro`

### Changing Colors
Edit CSS variables in `src/styles/globals.css`:
```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --secondary: 210 40% 96.1%;
  /* ... */
}
```

### Adding Analytics
In `src/config/site.ts`:
```typescript
analytics: {
  googleAnalytics: "G-XXXXXXXXXX",
  plausible: "yourdomain.com",
}
```

## 📦 Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (localhost:4321) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run deploy` | Deploy to Cloudflare Pages |

## 🚀 Tech Stack

- **Astro 4** - Static site generator
- **Tailwind CSS** - Utility-first styling
- **Lenis** - Smooth scrolling
- **Content Collections** - Type-safe YAML content
- **Cloudflare Pages** - Free hosting with global CDN

## 💡 Pro Tips

1. **Keep Hero.tsx for complex animations** - The React version exists if clients need fancy Framer Motion effects
2. **Use testimonials wisely** - 3 testimonials is usually perfect
3. **Pricing psychology** - Always highlight the middle tier as "featured"
4. **Mobile first** - Test on mobile before showing clients

---

Built for shipping fast. 🚀
  <slot />
</div>
```

### Adding Animations

React islands for interactive animations:

```tsx
// src/components/sections/YourSection.tsx
import { motion } from 'framer-motion';
import { fadeInUp } from '@lib/animations';

export default function YourSection() {
  return (
    <motion.div {...fadeInUp}>
      Your content
    </motion.div>
  );
}
```

## 🌐 Cloudflare Pages Deployment

### Via Wrangler CLI

```bash
npm run build
npm run deploy
```

### Via GitHub Integration

1. Push to GitHub
2. Connect repo in Cloudflare Pages dashboard
3. Build command: `npm run build`
4. Output directory: `dist`

**Free Tier Includes:**
- Unlimited bandwidth
- Global CDN
- 500 builds/month
- Automatic HTTPS
- DDoS protection

## 🎨 Customization

### Colors

Edit `tailwind.config.mjs` or CSS variables in `src/styles/globals.css`:

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --background: 0 0% 100%;
  /* ... */
}
```

### Fonts

Replace Inter in `src/layouts/BaseLayout.astro`:

```typescript
import '@fontsource/your-font/400.css';
```

### Animations

Create custom presets in `src/lib/animations.ts`:

```typescript
export const customAnimation = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.6 },
};
```

## 📝 Best Practices

1. **Island Strategy**: Use `client:load` for hero animations, `client:visible` for below-the-fold content
2. **Content First**: Edit content in `/content`, not in components
3. **Atomic Components**: Build small, reusable UI components in `/components/ui`
4. **TypeScript Paths**: Use `@components/*`, `@lib/*` aliases for imports
5. **Image Optimization**: Use Astro's `<Image>` component for automatic optimization

## 🐛 Troubleshooting

### TypeScript Errors

Run `npm install` to generate Astro type definitions.

### Build Errors

Check that all content files match their Zod schemas in `src/content/config.ts`.

### Deployment Issues

For static sites on Cloudflare Pages, the `@astrojs/cloudflare` adapter is not needed. Use `output: 'static'` in `astro.config.mjs`.

## 📄 License

MIT

---

**Built with ❤️ for solo developers who ship fast**
