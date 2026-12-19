import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/lib/db";
import { ProductQuery } from "../validation";
import { Prisma } from "../generated/prisma/client";
// Catalog data is the same for every visitor, so we cache it on the server
// and tag it. Admin mutations call updateTag("products") to refresh it.

// products/page.tsx
export async function getProducts(query: ProductQuery) {
    "use cache";
    cacheLife("hours");
    cacheTag("products");

    const where: Prisma.ProductWhereInput = {
        ...(query.q && {
            OR: [
                { name: { contains: query.q, mode: "insensitive" } },
                { description: { contains: query.q, mode: "insensitive" } },
            ],
        }),
        ...(query.category && { category: { slug: query.category } }),
    };

    const orderBy: Prisma.ProductOrderByWithRelationInput =
        query.sort == "price-asc"
            ? { priceInCents: "asc" }
            : query.sort == "price-desc"
                ? { priceInCents: "desc" }
                : { createdAt: "desc" };

    return await db.product.findMany({
        where,
        // orderBy: { createdAt: "desc" },
        orderBy,
        include: { category: true },
    });
}


export async function getCategories() {
    "use cache";
    cacheLife("days");
    cacheTag("categories");

    return db.category.findMany({ orderBy: { name: "asc" } });
}


export async function getFeaturedProducts() {
    "use cache";
    cacheLife("hours");
    cacheTag("products");

    return await db.product.findMany({
        where: { stock: { gt: 0 } },
        orderBy: { createdAt: "desc" },
        take: 4,
        include: { category: true },
    });
}


export async function getProductBySlug(slug: string) {
    "use cache";
    cacheLife("hours");
    cacheTag("products", `product-${slug}`);

    return await db.product.findUnique({
        where: { slug },   // localhost:3000/products/smart-watch
        include: { category: true },
    });
}

export async function getAllProductSlugs() {
    return await db.product.findMany({ select: { slug: true } });
}