import Link from "next/link";
import { Store } from "lucide-react";
import { CartButton } from "./cart-button";
export function SiteHeader() {
    return (
        <header className="bg-background/90 sticky top-0 z-40 border-b backdrop-blur">
            <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
                <Link href="/" className="text-brand flex items-center gap-2 text-lg font-bold">
                    <Store className="size-5" /> ShopNext
                </Link>
                <nav className="hidden gap-4 text-sm sm:flex">
                    <Link href="/products" className="hover:underline">
                        Products
                    </Link>
                </nav>
                <div className="ml-auto flex items-center gap-2">
                    <CartButton />
                </div>
            </div>
        </header >
    );
}