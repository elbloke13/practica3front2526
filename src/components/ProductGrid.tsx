import { Product } from "@/types/product";
import ProductCard from "./ProductCard";

type Params = {
    products: Product[];
}



const ProductGrid = ({ products }: Params) => {
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

export default ProductGrid;