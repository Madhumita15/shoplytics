export type ProductType ={
    title: string;
    description: string;
}

type ProductSize = "S"| "M" | "L" | "XL" | "XS" | "XXL"

export type ProductFormType ={
    title: string;
    description: string;
    category: string;
    variants: {
        stock: number;
        price: number;
        color: string;
        size:  ProductSize | ""
    }[],
    product_image?: File[] | []
}