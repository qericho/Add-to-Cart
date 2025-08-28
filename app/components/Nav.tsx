"use client";
import { useCartStore } from "@/store/cartStore";

const Nav = () => {
  const toggleCart = useCartStore((s) => s.toggleCart);
  const uniqueItemsCount = useCartStore((s) => s.items.length);

  return (
    <nav className="w-full border-b-gray-400 border shadow-sm py-4">
      <div className="w-full h-full flex items-center justify-between px-5 md:px-20 xl:px-50">
        <h1 className="text-xl">Ecommerce</h1>

        <button
          onClick={toggleCart}
          className="flex items-center justify-between px-2 py-1 relative border-gray-200 border w-18 rounded-lg text-xs cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="size-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
            />
          </svg>
          Cart
          {uniqueItemsCount > 0 && (
            <span className="absolute top-[-10] right-[-10] flex size-3 items-center justify-center rounded-full bg-red-500 p-2 text-xs text-white">
              {uniqueItemsCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Nav;
