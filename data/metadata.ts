import { Metadata } from "next";
import { siteConfig } from "./config";

export const defaultMetadata: Metadata = {
  title: {
    default: siteConfig.siteName,
    template: `%s | ${siteConfig.siteName}`,
  },
  description: siteConfig.description,
  keywords: ["toko roti", "bakery", "roti segar", "shopee", "tiktok shop", "jakarta"],
  authors: [{ name: siteConfig.siteName }],
  creator: siteConfig.siteName,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: siteConfig.siteName,
    title: siteConfig.siteName,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.siteName,
    description: siteConfig.description,
  },
};

export const homeMetadata: Metadata = {
  title: "Beranda",
  description: `${siteConfig.siteName} - ${siteConfig.tagline}. ${siteConfig.description}`,
  openGraph: {
    title: `${siteConfig.siteName} - ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export const productMetadata: Metadata = {
  title: "Produk Kami",
  description: "Jelajahi koleksi lengkap produk roti segar kami. Pesan melalui Shopee atau TikTok Shop untuk pengiriman cepat.",
  openGraph: {
    title: `Produk Kami | ${siteConfig.siteName}`,
    description: "Jelajahi koleksi lengkap produk roti segar kami.",
  },
};

export const aboutMetadata: Metadata = {
  title: "Tentang Kami",
  description: `Kenali lebih dekat ${siteConfig.siteName}. Kami memproduksi roti segar setiap hari dengan bahan berkualitas premium.`,
  openGraph: {
    title: `Tentang Kami | ${siteConfig.siteName}`,
    description: "Cerita dan komitmen kami dalam menghadirkan roti berkualitas.",
  },
};

export const locationMetadata: Metadata = {
  title: "Lokasi & Kontak",
  description: `Kunjungi toko ${siteConfig.siteName} di ${siteConfig.address}. ${siteConfig.businessHours}`,
  openGraph: {
    title: `Lokasi & Kontak | ${siteConfig.siteName}`,
    description: `Temukan kami di ${siteConfig.address}`,
  },
};
