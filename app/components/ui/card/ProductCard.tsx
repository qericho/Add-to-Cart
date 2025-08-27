import Image from "next/image";

const ProductCard = () => {
  return (
    <div className="w-full md:w-85 lg:w-80 xl:w-70 h-full border-gray-200 border rounded-2xl shadow-sm">
      <div className="w-full h-40 relative">
        <Image
          src={"/sample.jpg"}
          alt="sampleImg"
          fill
          className="object-cover rounded-t-2xl"
        />
      </div>
      {/* Product Details */}
      <div className="px-5 pt-10 pb-5">
        <span className="text-xs text-black bg-gray-200 px-2 py-1 rounded-full">
          Electronics
        </span>
        <div className="text-sm">
          <p className="my-1 text-black">Headset version 69</p>
          <p className="text-gray-500">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestiae
            libero dignissimos facere deserunt voluptatem accusamus omnis!
            Quibusdam fuga eligendi doloremque.
          </p>
          <p className="py-2 font-bold text-black">P100.00</p>
        </div>
      </div>
      {/* Add to cart button */}
      <div className="flex flex-col gap-y-3 px-5 py-3">
        {/* Quanity */}
        <div className="w-full flex items-center justify-center gap-x-5">
          <span className="cursor-pointer text-gray-400 text-sm border border-gray-300 rounded size-7 flex items-center justify-center">
            -
          </span>
          <span className="text-lg">0</span>
          <span className="cursor-pointer text-gray-400 text-sm border border-gray-300 rounded size-7 flex items-center justify-center">
            +
          </span>
        </div>
        <button className="w-full rounded-lg cursor-pointer bg-black hover:bg-[#313131] text-white text-xs font-semibold px-5 py-2  border">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
