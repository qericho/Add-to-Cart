import { NextPage } from "next";
import Nav from "./components/Nav";
import ProductList from "./components/ProductList";

const Page: NextPage = () => {
  return (
    <div>
      <Nav />
      <ProductList />
    </div>
  );
};

export default Page;
