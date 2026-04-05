import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(3, "Nama produk minimal 3 karakter"),
  price: z.number().nonnegative("Harga tidak boleh negatif"),
  stock: z.number().int().nonnegative(),
  description: z.string().optional(),
});
