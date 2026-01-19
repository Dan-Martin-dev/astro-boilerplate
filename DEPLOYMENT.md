# 🚀 Deployment Guide - Cloudflare Pages

Complete guide for deploying your Astro landing page to Cloudflare Pages.

## 📋 Prerequisites

- GitHub account
- Cloudflare account (free tier is sufficient)
- Git repository with your project

## 🎯 Deployment Methods

### Method 1: GitHub Integration (Recommended)

The easiest way to deploy with automatic rebuilds on every push.

#### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

#### Step 2: Connect to Cloudflare Pages

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**
3. Select your repository
4. Configure build settings:
   - **Production branch**: `main`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/` (or your project folder)

#### Step 3: Deploy

Click **Save and Deploy**. Your site will be live in ~2 minutes!

**Your site URL**: `https://your-project.pages.dev`

---

### Method 2: Wrangler CLI (Direct Deploy)

Deploy directly from your terminal without GitHub.

#### Step 1: Install Wrangler (if not already installed)

```bash
npm install -g wrangler
```

#### Step 2: Login to Cloudflare

```bash
wrangler login
```

#### Step 3: Build and Deploy

```bash
npm run build
npm run deploy
```

Or in one command:

```bash
npm run build && wrangler pages deploy dist --project-name=your-project-name
```

---

## ⚙️ Environment Variables

If you need environment variables (API keys, etc.):

### In Cloudflare Dashboard

1. Go to **Workers & Pages** > Your project > **Settings** > **Environment variables**
2. Add variables for **Production** and **Preview** environments

### In Code

Access them with `import.meta.env`:

```typescript
const apiKey = import.meta.env.PUBLIC_API_KEY;
```

**Note**: Prefix public variables with `PUBLIC_` to expose them to the browser.

---

## 🔄 Continuous Deployment

Once connected via GitHub:

1. Push to `main` branch → Production deployment
2. Push to other branches → Preview deployment

Each push creates a new deployment with a unique URL for testing.

---

## 🌍 Custom Domain

### Step 1: Add Custom Domain

1. Go to **Workers & Pages** > Your project > **Custom domains**
2. Click **Set up a custom domain**
3. Enter your domain (e.g., `example.com`)

### Step 2: Update DNS

Cloudflare will provide DNS records. Add them to your domain registrar:

```
CNAME  @  your-project.pages.dev
```

**Propagation time**: 5-10 minutes

---

## 🚀 Performance Optimization

### Already Included

✅ Automatic HTTP/3
✅ Brotli compression
✅ Global CDN (300+ locations)
✅ DDoS protection
✅ Automatic HTTPS/SSL

### Additional Optimizations

#### 1. Enable Cloudflare Cache

Add `public/_headers` file:

```
/*
  Cache-Control: public, max-age=31536000, immutable

/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/*.jpg
  Cache-Control: public, max-age=31536000, immutable

/*.png
  Cache-Control: public, max-age=31536000, immutable

/*.webp
  Cache-Control: public, max-age=31536000, immutable
```

#### 2. Use Cloudflare Image Optimization

For dynamic images, use Cloudflare Image Resizing (requires paid plan).

---

## 📊 Analytics

### Cloudflare Web Analytics (Free)

1. Go to **Analytics & Logs** > **Web Analytics**
2. Click **Add a site**
3. Copy the JavaScript snippet
4. Add to `src/layouts/BaseLayout.astro`:

```astro
<script 
  defer 
  src='https://static.cloudflareinsights.com/beacon.min.js' 
  data-cf-beacon='{"token": "your-token"}'
></script>
```

---

## 🐛 Troubleshooting

### Build Fails

**Error**: `Command not found: astro`

**Fix**: Ensure dependencies are installed in CI:

```json
{
  "scripts": {
    "build": "npm install && astro build"
  }
}
```

### 404 on Deployment

**Error**: Routes not working

**Fix**: Ensure `output: 'static'` in `astro.config.mjs`

### Slow Build Times

**Issue**: Builds taking too long

**Fix**: 
- Remove unused dependencies
- Use `pnpm` instead of `npm` (faster installs)
- Enable build cache in Cloudflare settings

---

## 💰 Free Tier Limits

Cloudflare Pages Free Tier:

| Feature | Limit |
|---------|-------|
| Builds per month | 500 |
| Bandwidth | Unlimited |
| Sites | Unlimited |
| Requests | 100,000/day |
| Custom domains | 100 per project |

Perfect for most landing pages!

---

## 🎉 Next Steps

After deployment:

1. ✅ Set up custom domain
2. ✅ Enable Web Analytics
3. ✅ Test performance with [PageSpeed Insights](https://pagespeed.web.dev/)
4. ✅ Submit sitemap to Google Search Console
5. ✅ Monitor with Cloudflare Dashboard

---

**Need help?** Check:
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)
- [Astro Deployment Guide](https://docs.astro.build/en/guides/deploy/cloudflare/)
