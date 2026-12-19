import { create } from "zustand";

export type CartItem = {
    productId: string;
    slug: string;
    name: string;
    priceInCents: number;
    imageUrl: string;
    quantity: number;
    maxStock: number;
}

type CartState = {
    items: CartItem[];
    addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;

};


const MAX_PER_ITEM = 10;

// create -> useCart hook
export const useCart = create<CartState>()((set) => ({
    items: [],
    addItem: (item, quantity = 1) =>
        set((state) => {
            // exising xa kinai
            const existing = state.items.find((i) => i.productId == item.productId); // true
            // limit find garxu
            const limit = Math.min(item.maxStock, MAX_PER_ITEM);     // 10
            // maxstock =21 , maxperitem=10; 
            if (existing) {
                return {
                    items: state.items.map((i) =>
                        i.productId == item.productId
                            ? { ...i, quantity: Math.min(i.quantity + quantity, limit) }  //7     6
                            : i,
                    ),
                };
            }
            return {
                items: [...state.items, { ...item, quantity: Math.min(quantity, limit) }],//   1   10
            };
        }),


export const selectCount = (s: CartState) =>
    s.items.reduce((sum, i) => sum + i.quantity, 0);


export const selectSubtotal = (s: CartState) =>
    s.items.reduce((sum, i) => sum + i.priceInCents * i.quantity, 0);