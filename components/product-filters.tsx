import Form from "next/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ProductQuery } from "@/lib/validation";
// type Props = { query: ProductQuery };

type Props = {
    query: ProductQuery;
    categories: { name: string; slug: string }[];
};


const selectClass =
    "h-9 rounded-lg border bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-ring";


// <Form> from next/form turns a GET form into a client-side navigation to
// /products?q=//. It works even before JavaScript loads.
// export function ProductFilters({ query }: Props) {

// /products?q=//.&category=//. It works even before JavaScript loads.
export function ProductFilters({ query, categories }: Props) {

    return (
        <Form action="/products" className="flex flex-col gap-3 sm:flex-row">
            <Input
                name="q"
                defaultValue={query.q}
                placeholder="Search products…"
                aria-label="Search products"
                className="h-9 sm:max-w-xs"
            />

            <select
                name="category"
                defaultValue={query.category ?? ""}
                aria-label="Category"
                className={selectClass}
            >
                <option value="">All categories</option>
                {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                        {c.name}
                    </option>
                ))}
            </select>
            <select
                name="sort"
                defaultValue={query.sort}
                aria-label="Sort by"
                className={selectClass}
            >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
            </select>
            <Button type="submit" className="h-9">
                Apply
            </Button>
        </Form>
    )
}