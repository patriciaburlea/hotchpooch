"use client";
import { SeparatorLine } from "../../shared-components";
import style from "./product-card.module.css";
import Image from "next/image";
import { CldImage } from "next-cloudinary";
import { Product } from "@/generated/prisma";

const ProductCard = ({ product }: { product: Product }) => {
  const { id, type, cover_photo_url, name, price } = product;
  return (
    <button className={style.Wrapper}>
      <div className={style.ImageWrapper}>
        <Image
          src={cover_photo_url}
          sizes="100%"
          fill
          alt={"img"}
          style={{ objectFit: "cover", borderRadius: "10px" }}
          loading="lazy"
          placeholder="empty"
        />
      </div>
      <div>{name}</div>
      <div className={style.HoverText}>{price} lei</div>
    </button>
  );
};

export default ProductCard;
