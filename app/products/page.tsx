import type { Metadata } from "next";
import { ProductGrid } from "@/components/product-grid";
import { sampleProducts } from "@/lib/sample-products";

export const metadata: Metadata = {
    title: "All products",
    description: "Browse, search and filter every product in the ShopNext catalog.",
};

export default function ProductsPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">All products</h1>
            <ProductGrid products={sampleProducts} />
        </div>
    );
}