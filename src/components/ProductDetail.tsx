'use client'

import { Product } from "@/types/product";
import Link from "next/link";
import { useState } from "react";

type Params = {
  product: Product;
};

const ProductDetail = ({ product }: Params) => {

  const pocasUnidades = product.stock <= 5;

  const [imagen, setImagen] = useState<number>(0);

  const sigImagen = () => {
    if(imagen === product.images.length-1){
        setImagen(0);
    }else{
        setImagen(imagen+1);
    }
  }

  const antImagen = () => {
    if(imagen ===  product.images.length -1) {
        setImagen(0);
    }
    else{
        setImagen(imagen - 1);
    }
  }


  return (
    <div className="detail">


      <div className="images">
        <button onClick={antImagen}>{"<"}</button>
        <img src={product.images.at(imagen)}></img>
        <button onClick={sigImagen}>{">"}</button>
      </div>

      <h1>{product.title}</h1>
      <p><strong>Categoria: </strong>{product.category}</p>
      <p><strong>Descripcion: </strong>{product.description}</p>
      <p><strong>Marca: </strong>{product.brand}</p>
      <p><strong>Valoración: </strong>{product.rating}</p>
      <p><strong>Peso: </strong>{product.weight} g</p>
      <div className="stock">
        <p><strong>Precio: </strong>{product.price}€</p>
        <p><strong>Stock:  </strong>{product.stock}</p>
        <p className= {pocasUnidades ? "nodisponible" : "disponible"}>{pocasUnidades ? "Quedan pocas unidades" : "Disponible"}</p>
      </div>
    <Link href="/">
        <button>Volver</button>
    </Link>
    </div>
  );
};

export default ProductDetail;