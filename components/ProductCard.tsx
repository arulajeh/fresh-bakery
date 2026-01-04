import Image from "next/image";
import { Product } from "@/data/types";
import CTAButton from "./CTAButton";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
      {/* Product Image */}
      <div className="relative h-64 bg-beige">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Product Info */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2">{product.name}</h3>
        <p className="text-warmBrown/70 mb-4">{product.description}</p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-2">
          <CTAButton
            href={product.shopeeUrl}
            label="Beli di Shopee"
            variant="primary"
            size="small"
          />
          <CTAButton
            href={product.tiktokUrl}
            label="Beli di TikTok"
            variant="secondary"
            size="small"
          />
        </div>
      </div>
    </div>
  );
}
