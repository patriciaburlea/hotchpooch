"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { SeparatorLine } from "../shared-components";
import style from "./product-list.module.css";
import ProductCard from "./productCard/product-card";

const ProductList = () => {
  const firstDivRef = useRef<HTMLDivElement>(null);
  const [marginLeft, setMarginLeft] = useState<number | null>(null);

  // Set marginLeft after component mounts
  useLayoutEffect(() => {
    if (firstDivRef.current) {
      setMarginLeft(firstDivRef.current.offsetWidth);
      console.warn("Updated marginLeft:", firstDivRef.current.offsetWidth);
    }
  }, []);

  return (
    <>
      <div className={style.WrapperFilters} ref={firstDivRef}>
        <div className={style.Filters}>
          <div> Tip produs </div>
          <div> Material </div>
        </div>
        <SeparatorLine
          orientation="vertical"
          style={{
            height: "50%",
            alignSelf: "center",
          }}
        />
      </div>
      {marginLeft !== null && (
        <div style={{ marginLeft: marginLeft + 50, marginRight: 50 }}>
          <h1>Rasfoieste produsele noastre</h1>
          <div className={style.ProductCards}>
            {Array.from({ length: 10 }, (_, i) => (
              <ProductCard key={i} />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default ProductList;
