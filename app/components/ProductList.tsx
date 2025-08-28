"use client";

import { useState } from "react";
import ProductCard from "./ui/card/ProductCard";
import Cart from "./ui/Cart";
import Filter from "./ui/filter/Filter";
import Search from "./ui/search/Search";
import { useProducts } from "@/queries/useProducts";
import Spinner from "./ui/Spinner/Spinner";

const ProductList = () => {
  const { data, isLoading, error } = useProducts();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Category");

  if (isLoading) return <Spinner />;
  if (error || !data) return <p>Error loading products</p>;

  // Extract categories from loaded data
  const categories = [
    "All Category",
    ...Array.from(new Set(data.products.map((p) => p.category))),
  ];

  // Filter products based on search query and selected category
  const filteredProducts = data.products.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
      (selectedCategory === "All Category" || p.category === selectedCategory)
  );

  return (
    <section className="w-full px-10 md:px-5 lg:px-0 xl:w-300 mx-auto relative">
      {/* Search and Filter */}
      <div className="w-full py-5 relative">
        <div className="w-full flex flex-col md:flex-row items-center justify-center mt-5 gap-3">
          <Search value={searchQuery} onChange={setSearchQuery} />
          <Filter
            categories={categories}
            onSelectCategory={setSelectedCategory}
          />
        </div>
      </div>

      {/* Product List */}
      <div className="w-full py-5 grid place-items-center grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} productId={product.id} />
        ))}
      </div>

      <div className="md:w-100 w-full fixed right-0 top-0">
        <Cart />
      </div>
    </section>
  );
};

export default ProductList;
