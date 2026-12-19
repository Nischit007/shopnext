"use client";

import { Button } from "@/components/ui/button";
import { useCart, type CartItem } from "@/store/cart";
import { toast } from "sonner";
type Props = { product: Omit<CartItem, "quantity"> };

export function AddToCartButton({ product }: Props) {

    const addItem = useCart((s) => s.addItem);

    const soldOut = product.maxStock == 0;

    return (
        <Button
        
            size="lg"
            className="bg-brand hover:bg-brand/90 h-11 w-full px-6 text-base sm:w-auto"
            disabled={soldOut}
            onClick={() => {
                addItem(product);
                toast.success(`${product.name} added to cart`)
            }}
        >
            {soldOut ? "Sold out" : "Add to cart"}
        </Button>
    );
}