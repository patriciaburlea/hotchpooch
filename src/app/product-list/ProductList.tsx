import { Product } from "@/generated/prisma";
import { SeparatorLine } from "../shared-components";
import style from "./product-list.module.css";
import ProductCard from "./productCard/product-card";
import ProductFilters from "./productFilters/ProductFilters";

const ProductList = ({ products }: { products: Product[] }) => {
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
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
