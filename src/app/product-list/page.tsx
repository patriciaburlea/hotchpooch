import { prisma } from "../utils/prisma/prisma";
import { createClient } from "../utils/supabase/server";
import ProductList from "./ProductList";

const ProductListModule = async () => {
  const products = await prisma.product.findMany();
  return <ProductList products={products} />;
};

export default ProductListModule;
