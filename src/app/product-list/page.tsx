import { SeparatorLine } from "../shared-components";
import style from "./product-list.module.css";
import ProductCard from "./productCard/product-card";
import ProductFilters from "./productFilters/ProductFilters";

const ProductList = () => {
  const productList = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    type: i % 2 === 0 ? "collars" : "leash", // Example: alternating types for demonstration
    material: i % 3 === 0 ? "biothane" : "paracord", // Example: alternating materials for demonstration
  }));

  return (
    <div className={style.Wrapper}>
      <div className={style.WrapperFilters}>
        <ProductFilters />
      </div>
      <div className={style.SeparatorWrapper}>
        <SeparatorLine className={style.Separator} orientation="vertical" />
      </div>
      <div className={style.ProductList}>
        <h1>Rasfoieste produsele noastre</h1>
        <div className={style.ProductCards}>
          {productList.map((product) => (
            <ProductCard key={product.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
