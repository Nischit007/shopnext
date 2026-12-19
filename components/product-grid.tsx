import { ProductCard } from "@/components/product-card";
import { Product } from "@/types/product";
import React from "react";


type Props = {
  products: Product[];
};

export function ProductGrid({ products }: Props) {
  if (products.length === 0) {
    return (
      <p className="py-16 text-center text-muted-foreground">
        No products found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard
          key={product.slug}
          product={product}
          eager={index < 4}
        />
      ))}
    </div>
  );
}


