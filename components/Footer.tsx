import Link from "next/link";
import { siteConfig } from "@/data/config";
import { Instagram, Facebook, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-warmBrown text-white mt-16">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">{siteConfig.siteName}</h3>
            <p className="text-cream/80">{siteConfig.tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Menu</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-cream/80 hover:text-orange transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/produk" className="text-cream/80 hover:text-orange transition-colors">
                  Produk
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="text-cream/80 hover:text-orange transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/lokasi" className="text-cream/80 hover:text-orange transition-colors">
                  Lokasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Hubungi Kami</h4>
            <p className="text-cream/80 mb-2">{siteConfig.phone}</p>
            <p className="text-cream/80 mb-4">{siteConfig.email}</p>

            <div className="flex space-x-4">
              {siteConfig.socialMedia.instagram && (
                <a
                  href={siteConfig.socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/80 hover:text-orange transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={24} />
                </a>
              )}
              {siteConfig.socialMedia.facebook && (
                <a
                  href={siteConfig.socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/80 hover:text-orange transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={24} />
                </a>
              )}
              {siteConfig.socialMedia.whatsapp && (
                <a
                  href={siteConfig.socialMedia.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/80 hover:text-orange transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle size={24} />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-cream/20 mt-8 pt-8 text-center text-cream/60">
          <p>&copy; {new Date().getFullYear()} {siteConfig.siteName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
