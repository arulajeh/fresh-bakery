export interface Product {
  id: string;
  name: string;
  description: string;
  shopeeUrl: string;
  tiktokUrl: string;
  image: string;
  featured?: boolean;
}

export interface SiteConfig {
  siteName: string;
  tagline: string;
  description: string;
  shopeeStoreUrl: string;
  tiktokStoreUrl: string;
  address: string;
  phone: string;
  email: string;
  businessHours: string;
  googleMapsEmbedUrl: string;
  socialMedia: {
    instagram?: string;
    facebook?: string;
    whatsapp?: string;
  };
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
}
