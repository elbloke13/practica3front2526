import { Product, ProductResponse } from "@/types/product";
import { api } from "./axios"




export const getProducts = async (): Promise<Product[]> =>{
    const response = await api.get<ProductResponse>("");
    return response.data.products;
};


export const getProduct = async (id: number):Promise<Product> => {
    const response = await api.get<Product>(`/${id}`);
    if(!response) throw new Error("Error al encontrar el producto")
    return response.data;
}