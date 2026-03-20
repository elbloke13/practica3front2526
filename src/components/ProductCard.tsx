import { Product } from "@/types/product";
import Link from "next/link";

type Params = {
    product: Product;
}

const ProductCard = ({ product }: Params) => {
  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3 >{product.title}</h3>

      <p>{product.category}</p>

      <p >{product.price}€</p>

      <Link href={`/product/${product.id}`}>
        <button>Ver detalles</button>
      </Link>
    </div>
  );
}


export default ProductCard;