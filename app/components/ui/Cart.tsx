"use client";

import Image from "next/image";
import { useCartStore } from "@/store/cartStore";

const Cart = () => {
  const {
    isCartOpen,
    closeCart,
    items,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
  } = useCartStore();

  if (!isCartOpen) return null;

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <>
      <div
        onClick={closeCart}
        className="w-full h-screen bg-black/50 fixed inset-0 z-[-10]"
      ></div>

      <div className="w-full md:w-100 h-screen bg-[#ffffff] z-99 px-3 py-2 relative overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between w-full">
          <div className="w-full">
            <h4 className="text-black text-sm font-semibold">Shopping Cart</h4>
            <span className="text-xs text-gray-400">
              {items.length} item{items.length !== 1 ? "s" : ""} in your cart
            </span>
          </div>
          <span onClick={closeCart} className="cursor-pointer">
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
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </span>
        </div>

        {/* Cart Items */}
        <div className="my-15">
          <ul className="space-y-3 relative">
            {items.map((item) => (
              <li key={item.id}>
                <div className="flex items-center justify-between border p-2 border-x-0 border-gray-200">
                  <div className="flex items-center gap-x-2">
                    <div className="size-15 relative">
                      <Image
                        src={item.thumbnail || "/sample.jpg"}
                        alt={item.title}
                        fill
                      />
                    </div>
                    <div>
                      <p className="text-black text-sm">{item.title}</p>
                      <p className="text-black text-xs">P{item.price}</p>
                      <div className="flex items-center gap-x-30">
                        <div className="flex gap-x-5 items-center">
                          <span
                            className="cursor-pointer text-sm border border-gray-400 size-5 flex items-center justify-center text-gray-400"
                            onClick={() => decrementQuantity(item.id)}
                          >
                            -
                          </span>
                          <span className="text-xl text-gray-500">
                            {item.quantity}
                          </span>
                          <span
                            className="cursor-pointer text-sm border border-gray-400 size-5 flex items-center justify-center text-gray-400"
                            onClick={() => incrementQuantity(item.id)}
                          >
                            +
                          </span>
                        </div>
                        <div
                          className="cursor-pointer hover:text-red-500"
                          onClick={() => removeFromCart(item.id)}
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
                              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-black text-sm font-semibold">
                    P{item.price * item.quantity}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="w-full px-2 py-2 space-y-2 absolute bottom-0 left-0 border-x-0 border-b-0 border-t-gray-200 border pt-5">
          <div className="flex items-center justify-between text-black text-sm">
            <p className="text-sm text-black">Subtotal:</p>
            <p className="text-black font-semibold">P{subtotal}</p>
          </div>
          <button className="w-full px-5 py-2 bg-black hover:bg-[#313131] text-sm text-white cursor-pointer">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </>
  );
};

export default Cart;
