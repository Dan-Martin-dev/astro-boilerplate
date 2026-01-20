/**
 * Site Configuration
 * ==================
 * Single source of truth for all client-specific branding.
 * Edit this file once per project to customize for each client.
 */

export const siteConfig = {
  // Brand Identity
  name: "Hello",
  tagline: "Your Tagline Here",
  logo: "/logo.svg", // Place in /public folder
  
  // Business Info
  email: "hello@yourbrand.com",
  phone: "+1 (555) 123-4567",
  address: "123 Main St, City, State 12345",
  
  // Social Links
  social: {
    twitter: "https://twitter.com/yourbrand",
    instagram: "https://instagram.com/yourbrand",
    linkedin: "https://linkedin.com/company/yourbrand",
    facebook: "https://facebook.com/yourbrand",
    github: "", // Leave empty to hide
  },
  
  // SEO Defaults
  seo: {
    title: "Sup nikas",
    description: "Transform your business with a stunning landing page that converts visitors into customers.",
    ogImage: "/og-image.png", // 1200x630 recommended
    twitterHandle: "@yourbrand",
  },
  
  // Footer
  footer: {
    copyright: `© ${new Date().getFullYear()} Your Brand. All rights reserved.`,
    links: {
      product: [
        { name: "Features", href: "#features" },
        { name: "Pricing", href: "#pricing" },
        { name: "Testimonials", href: "#testimonials" },
      ],
      resources: [
        { name: "FAQ", href: "#faq" },
        { name: "Support", href: "/support" },
        { name: "Contact", href: "#contact" },
      ],
      legal: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
      ],
    },
  },
  
  // Theme Colors (can be overridden in globals.css)
  colors: {
    primary: "222.2 47.4% 11.2%",
    accent: "210 40% 96.1%",
  },
  
  // Analytics (add your tracking IDs)
  analytics: {
    googleAnalytics: "", // GA4 measurement ID
    plausible: "", // Plausible domain
    fathom: "", // Fathom site ID
  },
  
  // Contact Form (configure your backend)
  forms: {
    contactEndpoint: "", // e.g., "https://formspree.io/f/xxxxx"
    newsletterEndpoint: "",
  },
};

export type SiteConfig = typeof siteConfig;
