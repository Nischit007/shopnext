import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/lib/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const db = new PrismaClient({ adapter });

const categories = [
    { name: "Audio", slug: "audio" },
    { name: "Wearables", slug: "wearables" },
    { name: "Home", slug: "home" },
    { name: "Accessories", slug: "accessories" },
];

const products = [
    {
        name: "Wireless Headphones",
        slug: "wireless-headphones",
        category: "audio",
        priceInCents: 12999,
        stock: 25,
        description:
            "Over-ear headphones with 40-hour battery life and deep, balanced sound.",
    },
    {
        name: "Bluetooth Speaker",
        slug: "bluetooth-speaker",
        category: "audio",
        priceInCents: 5999,
        stock: 40,
        description: "Waterproof portable speaker that fills a room with 360-degree sound.",
    },
    {
        name: "ANC Earbuds",
        slug: "noise-cancelling-earbuds",
        category: "audio",
        priceInCents: 9999,
        stock: 3,
        description: "Active noise cancelling earbuds with a pocket-sized charging case.",
    },
    {
        name: "Studio Microphone",
        slug: "studio-microphone",
        category: "audio",
        priceInCents: 14999,
        stock: 12,
        description: "USB condenser microphone for podcasts, streaming and voice-overs.",
    },
    {
        name: "Smart Watch",
        slug: "smart-watch",
        category: "wearables",
        priceInCents: 19999,
        stock: 18,
        description:
            "Track workouts, heart rate and sleep with a bright always-on display.",
    },
    {
        name: "Fitness Band",
        slug: "fitness-band",
        category: "wearables",
        priceInCents: 4999,
        stock: 60,
        description: "Lightweight band that counts steps and reminds you to move.",
    },
    {
        name: "VR Headset",
        slug: "vr-headset",
        category: "wearables",
        priceInCents: 39999,
        stock: 0,
        description: "Standalone virtual-reality headset with hand tracking.",
    },
    {
        name: "LED Desk Lamp",
        slug: "desk-lamp",
        category: "home",
        priceInCents: 3999,
        stock: 35,
        description: "Dimmable lamp with five colour temperatures and a USB charging port.",
    },
    {
        name: "Coffee Grinder",
        slug: "coffee-grinder",
        category: "home",
        priceInCents: 7999,
        stock: 20,
        description: "Burr grinder with 30 grind settings, from espresso to French press.",
    },
    {
        name: "Air Purifier",
        slug: "air-purifier",
        category: "home",
        priceInCents: 15999,
        stock: 9,
        description: "HEPA purifier that cleans a 40 m² room in under 15 minutes.",
    },
    {
        name: "Leather Backpack",
        slug: "leather-backpack",
        category: "accessories",
        priceInCents: 11999,
        stock: 14,
        description: "Full-grain leather backpack with a padded 16-inch laptop sleeve.",
    },
    {
        name: "USB-C Hub",
        slug: "usb-c-hub",
        category: "accessories",
        priceInCents: 3499,
        stock: 80,
        description:
            "7-in-1 hub: HDMI 4K, SD card, three USB-A ports and 100 W pass-through.",
    },
]
    async function main() {

        // Clean tables in dependency order so the seed can be re-run safely.
        await db.product.deleteMany();
        await db.category.deleteMany();

        const categoryIds = new Map<string, string>();
        for (const c of categories) {
            const created = await db.category.create({ data: c });
            categoryIds.set(c.slug, created.id);
        }
        for (const p of products) {
            const { category, ...rest } = p;
                await db.product.create({
                    data: {
                        ...rest,
                        imageUrl: `/products/${p.slug}.jpg`,
                        categoryId: categoryIds.get(category)!,
                    },
                });
}
}
console.log(`Seeded ${categories.length} categories, ${products.length} products.`);
main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(() => db.$disconnect());