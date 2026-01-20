# 📦 Landing Page Boilerplate - Project Overview

## 🎯 Purpose

A **production-ready Astro boilerplate** optimized for **solo developers** running a landing page business. Designed for:

- Fast client turnaround (customize in < 1 hour)
- Content-first workflow (edit YAML, not code)
- Free hosting (Cloudflare Pages)
- Premium feel (smooth animations, professional design)

## ✨ Key Features

### Content-Driven Architecture
- **All content in YAML files** - No code changes needed for text updates
- **Type-safe schemas** - Zod validation catches errors early
- **Centralized branding** - One config file for all client-specific settings

### Complete Landing Page Sections
| Section | Content File | Purpose |
|---------|--------------|---------|
| Hero | `hero/main.yaml` | First impression, main CTA |
| Features | `features/main.yaml` | 6 feature cards |
| Testimonials | `testimonials/*.yaml` | Social proof |
| Pricing | `pricing/main.yaml` | 3-tier pricing table |
| FAQ | `faq/main.yaml` | Common questions |
| CTA | `cta/main.yaml` | Final call-to-action |
| Footer | `config/site.ts` | Links, contact, legal |

### Developer Experience
- **TypeScript** throughout
- **Path aliases** for clean imports
- **Hot reload** for instant feedback
- **`new-client.sh`** script for quick project setup

## 📁 Project Structure

```
astro-boilerplate/
├── src/
│   ├── components/
│   │   ├── ui/              # Atomic components (Button, Card, Badge)
│   │   └── sections/        # Page sections (Hero, Features, Footer)
│   ├── content/             # Type-safe content
│   │   ├── config.ts        # Zod schemas
│   │   ├── hero/            # Hero content
│   │   ├── features/        # Features content
│   │   └── testimonials/    # Testimonials
│   ├── layouts/
│   │   └── BaseLayout.astro # Base layout with Lenis + noise
│   ├── lib/
│   │   ├── utils.ts         # cn() utility
│   │   └── animations.ts    # Framer Motion presets
│   ├── pages/
│   │   └── index.astro      # Main landing page
│   └── styles/
│       └── globals.css      # Global styles + CSS variables
├── public/                  # Static assets
├── .vscode/                 # VSCode settings
├── astro.config.mjs         # Astro configuration
├── tailwind.config.mjs      # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── wrangler.toml            # Cloudflare configuration
├── README.md                # Full documentation
├── DEPLOYMENT.md            # Deployment guide
├── STACK_GUIDE.md           # Architecture philosophy
└── package.json             # Dependencies
```

## 🚀 Quick Start Commands

```bash
# Development
npm run dev              # Start dev server at localhost:4321

# Production
npm run build            # Build for production
npm run preview          # Preview production build
npm run deploy           # Deploy to Cloudflare Pages

# Utilities
npm run astro            # Run Astro CLI commands
```

## 🎨 Components Available

### UI Components (Atomic)
- `Button.astro` - Multiple variants (default, outline, ghost, etc.)
- `Badge.astro` - Small labels with variants
- `Card.astro` - Container component
- `CardHeader.astro` - Card header section
- `CardTitle.astro` - Card title
- `CardDescription.astro` - Card description
- `CardContent.astro` - Card content wrapper

### Sections (Composite)
- `Hero.tsx` - React island with Framer Motion
- `Features.astro` - Feature grid (static)
- `GetStarted.astro` - Steps section (static)
- `Footer.astro` - Site footer (static)

## 📝 Content Management

All content is managed through **Content Collections** in `src/content/`:

```yaml
# src/content/hero/main.yaml
badge: "🚀 Your Badge Text"
heading: "Your Heading"
subheading: "Your subheading text"
ctaPrimary:
  text: "Button Text"
  href: "#section"
```

**Benefits:**
- ✅ Type-safe with Zod validation
- ✅ TypeScript autocomplete
- ✅ Build fails on invalid data
- ✅ Easy to edit without touching code

## 🎯 Island Strategy (Client-Side JS)

Following the STACK_GUIDE philosophy:

| Component | Directive | Reason |
|-----------|-----------|--------|
| Hero | `client:load` | Animations need to start immediately |
| Features | None | Static HTML, zero JS |
| GetStarted | None | Static HTML, zero JS |
| Footer | None | Static HTML, zero JS |

**Add more islands:**
```astro
<YourComponent client:visible />  <!-- Load when scrolled into view -->
<YourComponent client:idle />     <!-- Load when browser is idle -->
<YourComponent client:load />     <!-- Load immediately -->
```

## 🎨 Customization

### Change Colors

Edit `src/styles/globals.css`:

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --background: 0 0% 100%;
  /* ... */
}
```

Or use Tailwind directly:

```astro
<div class="bg-blue-500 text-white">
  Custom colored element
</div>
```

### Add Fonts

Replace Inter in `src/layouts/BaseLayout.astro`:

```typescript
import '@fontsource/your-font/400.css';
import '@fontsource/your-font/700.css';
```

Update `tailwind.config.mjs`:

```javascript
fontFamily: {
  sans: ['Your Font', 'system-ui', 'sans-serif'],
}
```

### Custom Animations

Add to `src/lib/animations.ts`:

```typescript
export const yourAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};
```

Use in React components:

```tsx
import { yourAnimation } from '@lib/animations';

<motion.div {...yourAnimation}>
  Content
</motion.div>
```

## 🌐 Deployment Options

### Option 1: GitHub + Cloudflare (Recommended)
Push to GitHub → Connect in Cloudflare Dashboard → Auto-deploy on push

### Option 2: Direct Deploy
```bash
npm run build
npm run deploy
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## 📊 Performance Targets

Expected Lighthouse scores:
- **Performance**: 95-100
- **Accessibility**: 95-100
- **Best Practices**: 95-100
- **SEO**: 95-100

## 🔧 Utilities Included

### `cn()` Function
Merge Tailwind classes with proper precedence:

```astro
import { cn } from '@lib/utils';

<div class={cn('base-classes', variant, className)} />
```

### Animation Presets
Pre-configured Framer Motion animations:

```typescript
import { fadeInUp, scaleIn, slideInLeft } from '@lib/animations';
```

## 📚 Documentation

- **README.md** - Full project documentation
- **DEPLOYMENT.md** - Step-by-step deployment guide
- **STACK_GUIDE.md** - Architecture philosophy and best practices
- **CONTRIBUTING.md** - How to contribute
- **CHANGELOG.md** - Version history

## 💡 Next Steps

1. ✅ Run `npm run dev` to start development
2. ✅ Edit content in `src/content/`
3. ✅ Customize colors in `src/styles/globals.css`
4. ✅ Add your own sections in `src/components/sections/`
5. ✅ Deploy to Cloudflare Pages
6. ✅ Set up custom domain
7. ✅ Enable analytics

## 🐛 Troubleshooting

**TypeScript errors after clone:**
```bash
npm install  # Generates Astro type definitions
```

**Build errors:**
- Check content matches Zod schemas in `src/content/config.ts`
- Ensure all imports use path aliases correctly

**Lenis not working:**
- Check browser console for errors
- Verify script is running in `BaseLayout.astro`

## 🤝 Support

- Open an issue on GitHub
- Check existing issues
- Read documentation files

## 📄 License

MIT - Use freely for personal or commercial projects.

---

**Built with ❤️ following the Solo Vibe Coder philosophy**

*Ship fast. Stay in flow. Make it beautiful.* ✨
