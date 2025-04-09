import { SeparatorLine } from "../shared-components";
import style from "./product-list.module.css";
import ProductCard from "./productCard/product-card";
import ProductFilters from "./productFilters/ProductFilters";
import ProductList from "./ProductList";

const ProductListModule = async () => {
  const productList = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    type: i % 2 === 0 ? "collars" : "leash", // Example: alternating types for demonstration
    material: i % 3 === 0 ? "biothane" : "paracord", // Example: alternating materials for demonstration
  }));

  return <ProductList />;
};

export default ProductList;
