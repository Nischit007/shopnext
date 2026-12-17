
import { formatPrice } from "@/lib/format";
import Image from "next/image";
import { Badge } from "./ui/badge";
import { Product } from "@/types/product";
import Link from "next/link";


type ProductCardProps = {
  eager?: boolean;
  product: Product
};


export const ProductCard = ({
  product,
  eager = false,
}: ProductCardProps) => {
  return (
    <Link
    href={`/products/${product.slug}`}
     className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition hover:shadow-lg">
      {/* Product Image */}
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          priority={eager}
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />

        {product.stock === 0 && (
          <Badge variant="secondary" className="absolute left-3 top-3">
            Sold out
          </Badge>
        )}
      </div>

      {/* Product Details */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {product.category.name}
        </p>

        <h3 className="line-clamp-2 font-semibold">
          {product.name}
        </h3>

        <p className="mt-auto font-bold text-brand">
          {formatPrice(product.priceInCents)}
        </p>
      </div>
    </Link>
  );
};
