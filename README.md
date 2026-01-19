# 🚀 Astro Landing Boilerplate

A production-ready Astro boilerplate optimized for **Cloudflare Pages** with React islands, Framer Motion, and premium UX. Built for developers who value flow state and shipping fast.

## ✨ Features

- ⚡ **Lightning Fast** - Built on Astro with zero JS by default
- 🎨 **Beautiful UI** - Shadcn-style components with Tailwind CSS
- 🚀 **Cloudflare Optimized** - Pre-configured for Cloudflare Pages free tier
- ✨ **Smooth Animations** - Framer Motion + Lenis for premium feel
- 📝 **Content Collections** - Type-safe content with Zod schemas
- 🛠️ **Developer Experience** - TypeScript, path aliases, atomic components

## 🛠️ Tech Stack

| Category | Tool |
|----------|------|
| Framework | Astro 4.x |
| Styling | Tailwind CSS |
| UI Logic | React (Islands) |
| Animations | Framer Motion |
| Smooth Scroll | Lenis |
| Content | Content Collections + Zod |
| Hosting | Cloudflare Pages |
| Fonts | @fontsource (self-hosted) |

## 📂 Project Structure

```
/
├── src/
│   ├── assets/          # Static assets
│   ├── components/
│   │   ├── ui/          # Atomic UI components (Button, Card, Badge)
│   │   └── sections/    # Page sections (Hero, Features, Footer)
│   ├── content/         # Type-safe content (YAML/Markdown)
│   │   ├── config.ts    # Zod schemas
│   │   ├── hero/
│   │   ├── features/
│   │   └── testimonials/
│   ├── layouts/         # Base layout with Lenis + ViewTransitions
│   ├── lib/             # Utilities (cn, animations)
│   ├── pages/           # Routes (index.astro)
│   └── styles/          # Global CSS
├── public/              # Static files
└── package.json
```

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to Cloudflare Pages
npm run deploy
```

## 🎯 Usage

### Editing Content

All content is managed through Content Collections in `src/content/`:

```yaml
# src/content/hero/main.yaml
badge: "🚀 Ship Fast"
heading: "Your Custom Heading"
subheading: "Your custom subheading"
```

TypeScript will validate your content and provide autocomplete!

### Creating Components

Use the atomic component structure:

```astro
---
// src/components/ui/YourComponent.astro
import { cn } from '@lib/utils';

interface Props {
  variant?: 'default' | 'custom';
  class?: string;
}

const { variant = 'default', class: className } = Astro.props;
---

<div class={cn('base-styles', variants[variant], className)}>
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
