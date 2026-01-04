import CTAButton from "@/components/CTAButton";
import { siteConfig } from "@/data/config";
import { aboutMetadata } from "@/data/metadata";

export const metadata = aboutMetadata;

export default function AboutPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container-custom max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Tentang Kami
        </h1>

        {/* Story Section */}
        <div className="prose prose-lg max-w-none mb-12">
          <h2 className="text-3xl font-bold mb-4">Cerita Kami</h2>
          <p className="text-warmBrown/80 mb-4">
            {siteConfig.siteName} dimulai dari passion keluarga kami dalam menciptakan roti berkualitas tinggi.
            Sejak awal, kami berkomitmen untuk hanya menggunakan bahan-bahan terbaik dan memproduksi roti
            segar setiap hari.
          </p>
          <p className="text-warmBrown/80 mb-4">
            Setiap roti yang kami buat adalah hasil dari dedikasi dan keahlian yang telah diasah selama
            bertahun-tahun. Kami bangga dapat menyajikan produk yang tidak hanya lezat, tetapi juga dibuat
            dengan cinta dan perhatian terhadap detail.
          </p>
        </div>

        {/* Values Section */}
        <div className="bg-beige rounded-lg p-8 mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Komitmen Kami</h2>

          <div className="space-y-6">
            <div className="flex items-start">
              <div className="text-3xl mr-4">🍞</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Kesegaran Setiap Hari</h3>
                <p className="text-warmBrown/70">
                  Semua produk kami diproduksi fresh setiap pagi untuk memastikan rasa dan tekstur terbaik.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-3xl mr-4">🌾</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Bahan Berkualitas Premium</h3>
                <p className="text-warmBrown/70">
                  Kami hanya menggunakan tepung terbaik, mentega berkualitas tinggi, dan bahan-bahan pilihan
                  tanpa pengawet berbahaya.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-3xl mr-4">👨‍🍳</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Keahlian & Dedikasi</h3>
                <p className="text-warmBrown/70">
                  Tim baker kami yang berpengalaman memastikan setiap produk dibuat dengan standar kualitas
                  tertinggi.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="text-3xl mr-4">❤️</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Kepuasan Pelanggan</h3>
                <p className="text-warmBrown/70">
                  Kepuasan Anda adalah prioritas utama kami. Kami terus berinovasi untuk menghadirkan
                  produk terbaik.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Siap Mencoba Produk Kami?</h3>
          <p className="text-warmBrown/70 mb-6">
            Pesan sekarang melalui marketplace favorit Anda atau kunjungi toko kami langsung!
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
              label="Lihat Lokasi Toko"
              variant="outline"
              size="large"
              external={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
