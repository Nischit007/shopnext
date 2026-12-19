import type { Metadata } from "next";
import { ProductGrid } from "@/components/product-grid";
import { getProducts } from "@/lib/data/products";
import { Suspense } from "react";
import { ProductFilters } from "@/components/product-filters";
import { ProductGridSkeleton } from "@/components/product-skeleton-grid";
import { productQuerySchema } from "@/lib/validation";

export const metadata: Metadata = {
    title: "All products",
    description: "Browse, search and filter every product in the ShopNext catalog.",
};

export default async function ProductsPage({ searchParams }: PageProps<"/products">) {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">All products</h1>
            <Suspense fallback={<ProductGridSkeleton />}>
                <ProductResults searchParams={searchParams} />
            </Suspense>
        </div>
    );
}

async function ProductResults({
    searchParams,
}: Pick<PageProps<"/products">, "searchParams">) {
    // Validate untrusted URL input: bad values fall back to safe defaults.
    const query = productQuerySchema.parse(await searchParams);
    const products = await getProducts(query);

    return (
        <div className="space-y-8">
            <ProductFilters query={query} />
            <p className="text-muted-foreground text-sm" data-testid="result-count">
                {products.length} {products.length == 1 ? "product" : "products"}
            </p>
            < ProductGrid products={products} />
        </div>
    );
}