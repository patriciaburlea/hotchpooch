import { SeparatorLine } from "../../shared-components";
import style from "./product-card.module.css";
import Image from "next/image";
import collarsBioImg from "../../../../public/assets/collars_bio.jpg";

const ProductCard = () => {
  return (
    <button className={style.Wrapper}>
      <div className={style.ImageWrapper}>
        <Image
          src="https://picsum.photos/400/700"
          alt="collars"
          fill
          sizes="100%"
          style={{ objectFit: "cover", borderRadius: "10px" }}
        />
      </div>
      <div>A lot of collars</div>
      <div className={style.HoverText}>show only on hover</div>
    </button>
  );
};

export default ProductCard;
