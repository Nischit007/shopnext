
import { ProductGrid } from "@/components/product-grid";
import {sampleProducts} from "@/lib/sample-products";


export default function HomePage() {
    return (
<section className="space-y-6">
    <h2 className="text-2xl font-bold">Featured</h2>
<ProductGrid products={sampleProducts.slice(0, 4)} />
</section>

    )
}