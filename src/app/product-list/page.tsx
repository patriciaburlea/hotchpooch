import { SeparatorLine } from "../shared-components";
import style from "./product-list.module.css";

const ProductList = () => {
  return (
    <div className={style.Wrapper}>
      <div className={style.Filters}>
        <div> Tip produs </div>
        <div> Material </div>
      </div>
      <SeparatorLine
        orientation="vertical"
        style={{ marginTop: "10%", marginLeft: "10%" }}
      />
      <div className={style.ProductList}>
        <h1>Rasfoieste produsele noastre</h1>
      </div>
    </div>
  );
};

export default ProductList;
