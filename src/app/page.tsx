"use client";

import { Product } from "@/types/product";
import { useEffect, useState } from "react";
import { getProducts } from "./lib/api/products";
import SearchInput from "../components/SearchInput";
import ProductGrid from "../components/ProductGrid";

export default function Home() {

  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    buscar();
  }, []);

  const buscar = async () => {

    setLoading(true);

    try {
      const products = await getProducts();
      setProducts(products);
      
    } catch (error) {
      setError("Error en la obtencion de productos");
    }finally{
      setLoading(false);
    }
  }
 
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <SearchInput searchQuery={searchQuery} setSearchQuery={setSearchQuery}></SearchInput>

    {loading && <p>Cargando productos ...</p>}
    {error && <p>{error}</p>}
    {!loading && !error && (
      <div>
      <p>{filteredProducts.length} resultados</p>
      <div>
          <ProductGrid products={filteredProducts}></ProductGrid>
      </div>
    </div>
    )}
    </div>
  );
}