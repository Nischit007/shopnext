import type { Metadata } from "next";
import { ProductGrid } from "@/components/product-grid";
import { Suspense } from "react";
import { ProductFilters } from "@/components/product-filters";
import { ProductGridSkeleton } from "@/components/product-skeleton-grid";
import { productQuerySchema } from "@/lib/validation";
import { getCategories, getProducts } from "@/lib/data/products";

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
    // // const products = await getProducts(query);
    // const categories= await getCategories();

    // Fetch in parallel: both requests start at the same time.
    const [products, categories] = await Promise.all([
        getProducts(query),
        getCategories(),
    ]);

    return (
        <div className="space-y-8">
              {/* <ProductFilters query={query}  /> */}
            <ProductFilters query={query} categories={categories} />
            <p className="text-muted-foreground text-sm" data-testid="result-count">
                {products.length} {products.length == 1 ? "product" : "products"}
            </p>
            < ProductGrid products={products} />
        </div>
    );
}