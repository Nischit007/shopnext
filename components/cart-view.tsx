"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { selectSubtotal, useCart } from "@/store/cart";
export function CartView() {
    const items = useCart((s) => s.items);
    const subtotal = useCart(selectSubtotal);
    if (items.length == 0) {
        return (
            <div className="py-16 text-center">
                <p className="text-muted-foreground mb-4">Your cart is empty.</p>
                <Button asChild>
                    <Link href="/products">Browse products</Link>
                </Button>
            </div>
        );
    }
    return (
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <ul className="divide-y rounded-xl border">
                {items.map((item) => (
                    <li key={item.productId} className="flex items-center gap-4 p-4">
                        <Image
                            src={item.imageUrl}
                            alt={item.name}
                            width={80}
                            height={80}
                            className="rounded-lg"
                        />
                        <div className="flex-1">
                            <Link
                                href={`/products/${item.slug}`}
                                className="font-medium hover:underline"
                            >
                                {item.name}
                            </Link>
                            <p className="text-muted-foreground text-sm">
                                {formatPrice(item.priceInCents)}
                            </p>
                        </div>
                        <span className="w-6 text-center" data-testid="quantity">
                            {item.quantity}
                        </span>
                    </li>
                ))}
            </ul>

            <aside className="h-fit space-y-4 rounded-xl border p-6">
                <div className="flex justify-between text-lg font-semibold">
                    <span>Subtotal</span>
                    <span data-testid="subtotal">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-muted-foreground text-sm">
                    Taxes and shipping calculated at checkout.
                </p>
            </aside>
        </div>
    )
}