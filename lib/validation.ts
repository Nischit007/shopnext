import { z } from "zod";

export const productQuerySchema = z.object({
    q: z.string().trim().max(100).optional().catch(undefined),  // input
});
export type ProductQuery = z.infer<typeof productQuerySchema>;