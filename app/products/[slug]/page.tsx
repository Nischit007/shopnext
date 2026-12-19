import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/lib/format";
import { getSampleProduct, sampleProducts } from "@/lib/sample-products";
import { SlugProps } from "@/types/slug";
import { getProductBySlug } from "@/lib/data/products";
import { AddToCartButton } from "@/components/add-to-cart-button";


// Pre-render every known product page at build time (SSG).
export async function generateStaticParams() {
    return sampleProducts.map((p) => ({ slug: p.slug }));
}


export default async function ProductPage({ params }: SlugProps
) {

    const { slug } = await params;
    const product = await getProductBySlug(slug);
    if (!product) notFound(); // shows app/not-found.tsx (and a noindex tag)

    return (
        <article className="grid gap-10 md:grid-cols-2">
            <div className="bg-muted relative aspect-square overflow-hidden rounded-2xl">
                <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    loading="eager" // above the fold: don't lazy-load (helps LCP)
                    fetchPriority="high"
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                />
            </div>
            <div className="space-y-6">
                <Badge variant="secondary">{product.category?.name}</Badge>
                <h1 className="text-4xl font-bold">{product.name}</h1>
                <p className="text-brand text-3xl font-bold">
                    {formatPrice(product.priceInCents)}
                </p>
                <p className="text-muted-foreground leading-7">{product.description}</p>
                <p className="text-sm" data-testid="stock">
                    {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                </p>
                <AddToCartButton
                    product={{
                        productId: product.id,
                        slug: product.slug,
                        name: product.name,
                        priceInCents: product.priceInCents,
                        imageUrl: product.imageUrl,
                        maxStock: product.stock,
                    }}
                />
            </div>
        </article>
    );
}