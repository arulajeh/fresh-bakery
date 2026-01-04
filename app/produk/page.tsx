import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { productMetadata } from "@/data/metadata";

export const metadata = productMetadata;

export default function ProductsPage() {
  return (
    <div className="py-16 bg-white">
      <div className="container-custom">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Produk Kami
        </h1>
        <p className="text-center text-xl text-warmBrown/70 mb-12 max-w-2xl mx-auto">
          Jelajahi koleksi lengkap roti segar kami. Pesan langsung melalui Shopee atau TikTok Shop!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
