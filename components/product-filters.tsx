import Form from "next/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ProductQuery } from "@/lib/validation";
type Props = { query: ProductQuery };
// <Form> from next/form turns a GET form into a client-side navigation to
// /products?q=//. It works even before JavaScript loads.
export function ProductFilters({ query }: Props) {
    return (
        <Form action="/products" className="flex flex-col gap-3 sm:flex-row">
            <Input
                name="q"
                defaultValue={query.q}
                placeholder="Search products…"
                aria-label="Search products"
                className="h-9 sm:max-w-xs"
            />
            <Button type="submit" className="h-9">
                Apply
            </Button>
        </Form>
    )
}