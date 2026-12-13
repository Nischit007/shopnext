export type Product={
    name: string;
    priceInCents: number;
    imageUrl: string;
    slug: string;
    description:string,
    stock: number;
    category: { name: string };
    eager?: boolean
};
