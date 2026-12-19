
import { ProductGrid } from "@/components/product-grid";
import { Button } from "@/components/ui/button";
import { getFeaturedProducts } from "@/lib/data/products";

import Link from "next/link";


export default async function HomePage() {
    const featured = await getFeaturedProducts()
    return (
        <div className="space-y-12">
            <section className="bg-brand rounded-2xl px-8 py-16 text-white">
                <p className="text-accent-brand mb-2 font-semibold">New season, new gear</p>
                <h1 className="mb-4 max-w-xl text-4xl font-bold tracking-tight sm:text-5xl">
                    Gadgets you&apos;ll actually use.
                </h1>
                <p className="mb-8 max-w-lg text-white/80">
                    Headphones, wearables and home tech - shipped fast, with free returns.
                </p>
                <Button
                    asChild
                    size="lg"
                    className="bg-accent-brand text-brand hover:bg-accent-brand/90 h-11 px-6"
                >
                    <Link href="/products">Shop all products</Link>
                </Button>
            </section>
            <section className="space-y-6">
                <div className="flex items-end justify-between">
                    <h2 className="text-2xl font-bold">Featured</h2>
                    <Link
                        href="/products"
                        className="text-brand text-sm font-medium hover:underline"
                    >
                        View all →
                    </Link>
                </div>
                <ProductGrid products={featured} />
            </section>
        </div>

    )
}