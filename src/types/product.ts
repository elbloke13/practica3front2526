

export type Product = {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    thumbnail: string;
    brand: string;
    rating: number;
    stock: number;
    weight: number;
    images: string[];
}


export type ProductResponse = {
    products: Product[];
}