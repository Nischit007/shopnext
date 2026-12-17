import { Product } from "@/types/product";


export const sampleProducts:Product[] = [
    {
        name: "Wireless Headphones",
        slug: "wireless-headphones",
        description:
            "Over-ear headphones with 40-hour battery life and deep, balanced sound.",
        priceInCents: 12999,

        imageUrl: "/products/wireless-headphones.jpg",
        stock: 25,
        eager:true,
        category: { name: "Audio" },
    },
    {
        name: "Smart Watch",
        slug: "smart-watch",
        description: "Track workouts, heart rate and sleep with a bright display.",
        priceInCents: 19999,
        imageUrl: "/products/smart-watch.jpg",
        stock: 18,
        category: { name: "Wearables" },
    },
    {
        name: "VR Headset",
        slug: "vr-headset",
        description: "Standalone virtual-reality headset with hand tracking.",
        priceInCents: 39999,
        imageUrl: "/products/vr-headset.jpg",
        stock: 0,
        category: { name: "Wearables" },
    },
    {
        name: "Coffee Grinder",
        slug: "coffee-grinder",
        description: "Burr grinder with 30 settings, from espresso to French press.",
        priceInCents: 7999,
        imageUrl: "/products/coffee-grinder.jpg",
        stock: 20,
        category: { name: "Home" },
    },
    {
        name: "USB-C Hub",
        slug: "usb-c-hub",
        description: "7-in-1 hub: HDMI 4K, SD card, three USB-A ports and charging.",
        priceInCents: 3499,
        imageUrl: "/products/usb-c-hub.jpg",
        stock: 80,
        category: { name: "Accessories" },
    }
]


// export const sampleProducts = []

export   function getSampleProduct(slug: string) {
// await new Promise((resolve) => setTimeout(resolve, 3000));
return sampleProducts.find((p) => p.slug == slug);
}