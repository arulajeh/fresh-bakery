import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import CTAButton from "@/components/CTAButton";
import { products } from "@/data/products";
import { homeMetadata } from "@/data/metadata";

export const metadata = homeMetadata;

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <>
      <HeroSection />

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Produk Unggulan
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <CTAButton
              href="/produk"
              label="Lihat Semua Produk"
              variant="primary"
              size="large"
              external={false}
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-beige">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Mengapa Pilih Kami?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🥖</div>
              <h3 className="text-xl font-bold mb-2">Produksi Harian</h3>
              <p className="text-warmBrown/70">
                Roti diproduksi fresh setiap hari untuk kesegaran maksimal
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-xl font-bold mb-2">Bahan Premium</h3>
              <p className="text-warmBrown/70">
                Menggunakan bahan berkualitas tinggi tanpa pengawet berbahaya
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">🏆</div>
              <h3 className="text-xl font-bold mb-2">Proses In-House</h3>
              <p className="text-warmBrown/70">
                Semua produk dibuat sendiri dengan resep rahasia keluarga
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
