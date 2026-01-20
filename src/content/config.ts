import { z, defineCollection } from 'astro:content';

// =============================================================================
// CONTENT COLLECTIONS
// Edit YAML files in each folder to update content without touching code
// =============================================================================

// Hero Section - src/content/hero/main.yaml
const heroCollection = defineCollection({
  type: 'data',
  schema: z.object({
    badge: z.string(),
    heading: z.string(),
    subheading: z.string(),
    ctaPrimary: z.object({
      text: z.string(),
      href: z.string(),
    }),
    ctaSecondary: z.object({
      text: z.string(),
      href: z.string(),
    }),
  }),
});

// Features Section - src/content/features/main.yaml
const featuresCollection = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    features: z.array(
      z.object({
        icon: z.string(),
        title: z.string(),
        description: z.string(),
      })
    ),
  }),
});

// Testimonials - src/content/testimonials/*.yaml (one file per testimonial)
const testimonialsCollection = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    company: z.string().optional(),
    content: z.string(),
    avatar: z.string().optional(),
    rating: z.number().min(1).max(5).optional(),
  }),
});

// Pricing Section - src/content/pricing/main.yaml
const pricingCollection = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    plans: z.array(
      z.object({
        name: z.string(),
        description: z.string(),
        price: z.string(),
        period: z.string().optional(),
        featured: z.boolean().default(false),
        features: z.array(z.string()),
        ctaText: z.string(),
        ctaHref: z.string(),
      })
    ),
  }),
});

// CTA Section - src/content/cta/main.yaml
const ctaCollection = defineCollection({
  type: 'data',
  schema: z.object({
    heading: z.string(),
    subheading: z.string(),
    primaryButton: z.object({
      text: z.string(),
      href: z.string(),
    }),
    secondaryButton: z.object({
      text: z.string(),
      href: z.string(),
    }).optional(),
  }),
});

// FAQ Section - src/content/faq/main.yaml
const faqCollection = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    items: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    ),
  }),
});

// Export all collections
export const collections = {
  hero: heroCollection,
  features: featuresCollection,
  testimonials: testimonialsCollection,
  pricing: pricingCollection,
  cta: ctaCollection,
  faq: faqCollection,
};
