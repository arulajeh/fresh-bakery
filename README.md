# 🍞 Bakery Company Profile Website

A **static company profile & product catalog website** for a bakery business, built with **Next.js (App Router) and Static Site Generation (SSG)**.

This website focuses on **branding, trust, and traffic redirection** to external marketplaces (Shopee & TikTok Shop), not on direct online transactions.

---

## ✨ Purpose

This project is designed to:
- Represent a **physical bakery store** with in-house production
- Build **brand credibility & trust**
- Showcase products through a clean catalog
- Funnel users to:
  - 🛒 Shopee
  - 🛒 TikTok Shop
  - 📍 Offline store (Google Maps)

❗ **No checkout, payment, or user account system is implemented on this website.**

---

## 🧱 Tech Stack

- **Framework:** Next.js (App Router)
- **Rendering Strategy:** Static Site Generation (SSG)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment Target:** Vercel / Netlify / Cloudflare Pages

---

## 📄 Pages Structure

### `/` — Home
- Hero section with value proposition
- Bakery/product visuals (placeholder images)
- Primary CTA buttons:
  - Beli di Shopee
  - Beli di TikTok Shop
  - Kunjungi Toko

---

### `/produk` — Product Catalog
- List of bakery products
- Each product includes:
  - Image (placeholder)
  - Name
  - Short description
  - CTA links to Shopee & TikTok Shop

> ⚠️ No cart, pricing logic, or checkout flow

---

### `/tentang` — About Us
- Bakery story
- In-house production narrative
- Quality & freshness emphasis

---

### `/lokasi` — Location & Contact
- Google Maps embed
- Store address
- Business hours
- Social media links

---

## 🖼️ Images & Assets Policy

🚧 **Important**

- All images used in this project are **placeholders**
- Final assets (logo, product photos, brand visuals) will be:
  - Prepared separately
  - Manually copied into the project later

Please:
- Keep image paths & filenames final-ready
- Do not design final branding visuals

---

## 🎨 Color Tone Guidelines

The UI uses **warm, natural, appetizing tones** suitable for a bakery business.

### Primary Colors
- Warm Brown — `#6B3E26`
- Cream / Off-white — `#FFF7ED`
- Soft Beige — `#EAD7C5`

### Accent Colors
- Muted Orange — `#D97706`
- Olive Green — `#6B8E23`

### Avoid
- Neon colors
- Rainbow gradients
- Overly playful palettes

Overall visual feel:
> Warm • Trustworthy • Artisanal • Premium but approachable

---

## 📦 Data Handling

- All content is **static**
- Product data is stored in local **TypeScript / JSON files**
- No CMS or backend integration in this version

Example:

```ts
export const products = [
  {
    id: "roti-coklat",
    name: "Roti Coklat",
    description: "Roti lembut dengan isian coklat premium",
    shopeeUrl: "#",
    tiktokUrl: "#",
    image: "/placeholders/roti.jpg"
  }
]
```

---

## 🚀 Getting Started

### Install dependencies
```bash
npm install
```

### Run development server
```bash
npm run dev
```

### Build for production (SSG)
```bash
npm run build
```

### Preview production build
```bash
npm run start
```

---

## 🔍 SEO Considerations

- Static HTML output (SSG)
- Page-level metadata implemented
- Optimized for:
  - Brand search
  - Local bakery discovery

---

## 🛣️ Future Improvements (Out of Scope)

These are intentionally **not implemented** in this version:
- Admin panel
- Authentication
- Headless CMS
- Incremental Static Regeneration (ISR)
- Native checkout & payment

They may be considered in future versions if the business scales.

---

## ✅ Definition of Done

- All pages are statically generated
- Placeholder images used consistently
- Clean, maintainable codebase
- SEO metadata implemented
- Fast load performance

---

## 📌 Notes

This repository focuses on **structure, clarity, and scalability**, not content perfection.
All copy, images, and links are assumed to be **temporary** and replaceable.

---

Happy building 🍞✨

