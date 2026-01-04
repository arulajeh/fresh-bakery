import MapEmbed from "@/components/MapEmbed";
import CTAButton from "@/components/CTAButton";
import { siteConfig } from "@/data/config";
import { locationMetadata } from "@/data/metadata";
import { MapPin, Clock, Phone, Mail } from "lucide-react";

export const metadata = locationMetadata;

export default function LocationPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container-custom max-w-6xl">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Lokasi & Kontak
        </h1>
        <p className="text-center text-xl text-warmBrown/70 mb-12">
          Kunjungi toko kami atau hubungi kami untuk informasi lebih lanjut
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Temukan Kami</h2>
            <MapEmbed />
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Informasi Kontak</h2>

            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="text-orange mr-4 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-bold mb-1">Alamat</h3>
                  <p className="text-warmBrown/70">{siteConfig.address}</p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="text-orange mr-4 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-bold mb-1">Jam Operasional</h3>
                  <p className="text-warmBrown/70">{siteConfig.businessHours}</p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="text-orange mr-4 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-bold mb-1">Telepon</h3>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="text-warmBrown/70 hover:text-orange transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="text-orange mr-4 mt-1 flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-bold mb-1">Email</h3>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-warmBrown/70 hover:text-orange transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 space-y-3">
              <h3 className="font-bold mb-3">Pesan Sekarang</h3>
              <CTAButton
                href={siteConfig.shopeeStoreUrl}
                label="Belanja di Shopee"
                variant="primary"
                size="medium"
              />
              <div className="mt-2">
                <CTAButton
                  href={siteConfig.tiktokStoreUrl}
                  label="Belanja di TikTok Shop"
                  variant="secondary"
                  size="medium"
                />
              </div>
              {siteConfig.socialMedia.whatsapp && (
                <div className="mt-2">
                  <CTAButton
                    href={siteConfig.socialMedia.whatsapp}
                    label="Chat via WhatsApp"
                    variant="outline"
                    size="medium"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
