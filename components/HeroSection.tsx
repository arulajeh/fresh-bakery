import CTAButton from "./CTAButton";
import { siteConfig } from "@/data/config";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-beige to-cream py-20">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {siteConfig.tagline}
          </h1>
          <p className="text-xl md:text-2xl text-warmBrown/80 mb-8">
            {siteConfig.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CTAButton
              href={siteConfig.shopeeStoreUrl}
              label="Belanja di Shopee"
              variant="primary"
              size="large"
            />
            <CTAButton
              href={siteConfig.tiktokStoreUrl}
              label="Belanja di TikTok Shop"
              variant="secondary"
              size="large"
            />
            <CTAButton
              href="/lokasi"
              label="Kunjungi Toko"
              variant="outline"
              size="large"
              external={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
