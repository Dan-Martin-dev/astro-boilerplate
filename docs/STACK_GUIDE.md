# 🎯 The Solo Vibe Coder's Astro Landing Page Stack

> For developers who value **flow state**, **aesthetics**, and **shipping fast** without enterprise bloat.

This guide focuses on **Developer Experience (DX)** and **Visual Impact**.

---

## 🛠️ The "Solo Vibe" Tech Stack

This stack lets you copy/paste high-quality UI components while keeping sites blazing fast.

| Category | Tool | Why? |
|----------|------|------|
| **Styling** | Tailwind CSS | Essential for speed. No context switching between CSS/HTML files. |
| **Logic/UI** | React | Best animation libraries (Framer Motion, React Three Fiber) and UI kits (Shadcn) are React-first. |
| **Motion** | Framer Motion | Easier to read/write than GSAP for solo devs. Declarative animations work perfectly inside Astro Islands. |
| **Scrolling** | Lenis | Mandatory for that premium feel. Zero-config momentum scrolling. |
| **Content** | Astro Content Collections | Type-safe Markdown/MDX. Don't hardcode text in HTML. |
| **Utils** | `clsx` + `tailwind-merge` | Create reusable components with overwritable styles. |
| **Fonts** | `@fontsource` | Self-host fonts automatically. Prevents layout shift and boosts speed. |

---

## 🧠 Best Practices

### 1. Atomic Component Structure (Shadcn Style)

Don't build huge page files. Build small, dumb UI components you can reuse across projects.

**Structure:** `src/components/ui/`

**What goes here:** `Button.astro`, `Badge.astro`, `Card.astro`

**The Trick:** Use `tailwind-merge` so you can pass custom classes later.

```typescript
// src/lib/utils.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

### 2. Island Strategy (Hydration Discipline)

Astro is static by default. To achieve Awwwards-level performance, be strategic about JavaScript:

| Type | Use Case | Directive |
|------|----------|-----------|
| **Static** | Headers, Footers, Text layouts | None (Zero JS) |
| **Interactive** | Animations on scroll | `client:visible` |
| **Critical** | Hero animations (must start immediately) | `client:load` |

```astro
<!-- Hero loads instantly -->
<HeroAnimation client:load />

<!-- Reviews only hydrate when scrolled into view -->
<TestimonialsCarousel client:visible />
```

---

### 3. Content Collections for Data

As a solo dev, you don't want to edit HTML just to change a testimonial or feature description.

1. Create `src/content/config.ts` with a Zod schema
2. Store landing page data in `src/content/landing/hero.md` or `features.yaml`

**Benefits:**
- TypeScript autocomplete for your content
- Build fails if you forget required fields (catches bugs before shipping)
- Single source of truth for all copy

---

### 4. Global Layout Wrapper

Put site-wide effects in one layout file:

```astro
---
// src/layouts/BaseLayout.astro
import { ViewTransitions } from 'astro:transitions';
---

<!DOCTYPE html>
<html lang="en">
  <head>
    <ViewTransitions />
  </head>
  <body>
    <slot />
  </body>
</html>

<script>
  // Initialize Lenis for smooth scrolling on every page
  import Lenis from '@studio-freight/lenis';
  
  const lenis = new Lenis();
  
  function raf(time: number) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  
  requestAnimationFrame(raf);
</script>
```

---

### 5. Image Optimization

**Never use a standard `<img>` tag.**

Use Astro's built-in `<Image />` component:

```astro
---
import { Image } from 'astro:assets';
import heroImage from '../assets/hero.jpg';
---

<Image 
  src={heroImage} 
  alt="Hero" 
  width={1200} 
  height={800}
  loading="eager" <!-- for above-the-fold images -->
/>
```

**Automatic benefits:**
- WebP/AVIF conversion
- Lazy loading
- No Cumulative Layout Shift (CLS)

---

## 📂 Recommended Folder Structure

Organized for maintaining flow state:

```
/src
  /assets          # Images, fonts, static files
  /components
    /ui            # Reusable atoms (Button, Badge, Separator)
    /sections      # Page sections (Hero, Features, Pricing)
    /interactive   # React/Svelte islands (Canvas, Carousels)
  /layouts         # Base layout (SEO, Lenis, Navbar)
  /lib             # utils.ts (cn function), animations.ts
  /pages           # index.astro, about.astro
  /content         # Markdown/YAML data for the site
  /styles          # global.css (Tailwind directives, custom props)
```

---

## 🚀 The "Vibe Coder" Workflow

```
1. DRAFT    → Define content in /content (write copy first!)
2. SCAFFOLD → Layout structure in index.astro using semantic HTML
3. STYLE    → Build UI components in /ui with Tailwind
4. JUICE    → Add React islands in /interactive for the "wow" factor
5. SHIP     → Deploy to Vercel/Cloudflare Pages
```

---

## 💡 Pro Tips

### Grainy Texture Overlay (Awwwards Style)

That noise texture seen on high-end sites:

```astro
<!-- In BaseLayout.astro -->
<div 
  class="pointer-events-none fixed inset-0 z-50 opacity-[0.03] mix-blend-overlay"
  style="background-image: url('/noise.png');"
/>
```

Or generate it with CSS (no image needed):

```css
.noise-overlay {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
}
```

### Performance Checklist

- [ ] Use `loading="eager"` only for above-the-fold images
- [ ] Preload critical fonts with `<link rel="preload">`
- [ ] Keep React islands small and isolated
- [ ] Use `client:visible` over `client:load` when possible
- [ ] Enable Astro's built-in asset compression

### Quick Animation Presets

```typescript
// src/lib/animations.ts
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" }
};

export const staggerContainer = {
  animate: { transition: { staggerChildren: 0.1 } }
};
```

---

## 📦 Quick Install

```bash
# Create new Astro project
npm create astro@latest

# Add essentials
npx astro add tailwind react
npm install framer-motion @studio-freight/lenis clsx tailwind-merge
npm install -D @fontsource/inter
```

---

*Ship fast. Stay in flow. Make it beautiful.* ✨
