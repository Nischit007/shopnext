import { z } from "zod";

export const productQuerySchema = z.object({
    q: z.string().trim().max(100).optional().catch(undefined),  // input
    category: z.string().trim().max(50).optional().catch(undefined),   // category
    sort: z.enum(["newest", "price-asc", "price-desc"]).catch("newest"),  // sort with price
});
export type ProductQuery = z.infer<typeof productQuerySchema>;