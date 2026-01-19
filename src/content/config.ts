import { z, defineCollection } from 'astro:content';

// Define the schema for hero content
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

// Define the schema for features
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

// Define the schema for testimonials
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

// Export collections
export const collections = {
  hero: heroCollection,
  features: featuresCollection,
  testimonials: testimonialsCollection,
};
