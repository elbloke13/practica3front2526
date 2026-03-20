'use client'

import { getProduct } from "@/app/lib/api/products";
import ProductDetail from "@/components/ProductDetail";
import type { Product } from "@/types/product";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";


const ProductHome = () => {

    const params = useParams();
    const id = params.id;
    const [loading, setLoading] = useState<boolean>(false)
    const [product, setProduct] = useState<Product>();
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        buscar(Number(id));
    },[id])

    const buscar = async (id: number) => {
        setLoading(true);

        try {
            const product = await getProduct(id);
            setProduct(product);
        } catch (error) {
            setError("Error al encontrar el producto");
        }finally{
            setLoading(false);
        }
        
    }

    return(

        <div>
        {loading && <p>Cargando productos ...</p>}
        {error && <p> {error}</p>}
        {!loading && !error && (
            <div>
           {product && <ProductDetail product={product} />}  
           </div>
        )}
        </div>
            
        

    )
}

export default ProductHome;