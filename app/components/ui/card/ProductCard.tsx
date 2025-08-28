"use client";

import Image from "next/image";
import { useProduct } from "@/queries/useProducts";
import { useCartStore } from "@/store/cartStore";

interface ProductCardProps {
  productId: number;
}

const ProductCard = ({ productId }: ProductCardProps) => {
  const { data: product, isLoading, error } = useProduct(productId);
  const addToCart = useCartStore((state) => state.addToCart);

  if (isLoading) return <p>Loading...</p>;
  if (error || !product) return <p>Error loading product</p>;

  return (
    <div className="w-full md:w-85 lg:w-80 xl:w-70 h-full border-gray-200 border rounded-2xl shadow-sm">
      {/* Image */}
      <div className="w-full h-40 relative">
        <Image
          src={product.thumbnail ?? "/sample.jpg"}
          alt={product.title}
          fill
          className="object-contain rounded-t-2xl"
        />
      </div>

      {/* Product Details */}
      <div className="px-5 pt-10 pb-5">
        <span className="text-xs text-black bg-gray-200 px-2 py-1 rounded-full">
          {product.category}
        </span>
        <div className="text-sm">
          <p className="my-1 text-black">{product.title}</p>
          <p className="text-gray-500">
            {product.description.length > 150
              ? product.description.slice(0, 150) + "..."
              : product.description}
          </p>
          <p className="py-2 font-bold text-black">P{product.price}</p>
        </div>
      </div>

      {/* Add to cart button */}
      <div className="flex flex-col gap-y-3 px-5 py-3">
        <button
          className="w-full rounded-lg cursor-pointer bg-black hover:bg-[#313131] text-white text-xs font-semibold px-5 py-2 border"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
