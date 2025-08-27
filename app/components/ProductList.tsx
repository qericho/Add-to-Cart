import ProductCard from "./ui/card/ProductCard";
import Filter from "./ui/filter/Filter";
import Search from "./ui/search/Search";

const ProductList = () => {
  return (
    <section className="w-full px-10 md:px-5 lg:px-0 xl:w-300 mx-auto">
      {/* Search and Filter */}
      <div className="w-full py-5">
        <div className="w-full flex flex-col md:flex-row items-center justify-center mt-5 gap-3">
          <Search />
          <Filter />
        </div>
      </div>
      {/* Product List */}
      <div className="w-full py-5 grid place-items-center grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
    </section>
  );
};

export default ProductList;
