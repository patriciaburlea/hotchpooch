import { SeparatorLine } from "../shared-components";
import style from "./product-list.module.css";
import ProductCard from "./productCard/product-card";

const ProductList = () => {
  return (
    <div className={style.Wrapper}>
      <div className={style.WrapperFilters}>
        <div className={style.Filters}>
          <div> Tip produs </div>
          <div> Material </div>
        </div>
      </div>
      <div className={style.SeparatorWrapper}>
        <SeparatorLine className={style.Separator} orientation="vertical" />
      </div>
      <div className={style.ProductList}>
        <h1>Rasfoieste produsele noastre</h1>
        <div className={style.ProductCards}>
          {Array.from({ length: 10 }, (_, i) => (
            <ProductCard key={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
