
"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { selectCount, useCart } from "@/store/cart";


export function CartButton() {
    const count = useCart(selectCount);
    return (
        <Link
            href="/cart"
            className="hover:bg-muted relative inline-flex size-9 items-center justify-center
rounded-lg"
            aria-label={`Cart with ${count} items`}
        >
            <ShoppingCart className="size-5" />
            {count > 0 && (
                <span
                    className="bg-accent-brand absolute -top-1 -right-1 flex size-5 items-center justify-
center rounded-full text-[11px] font-bold text-white">
                    {count}
                </span>
            )}
        </Link>
    );
}