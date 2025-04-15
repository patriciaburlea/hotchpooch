import { prisma } from "../utils/prisma/prisma";
import ProductList from "./ProductList";

const ProductListModule = async () => {
  const products = await prisma.product.findMany();
  return <ProductList products={products} />;
};

export default ProductListModule;
