import { z } from "zod";

/**
 * Product content model — design.md §7.3 (binding contract).
 * Frontmatter of `content/products/*.md`; slug = filename without .md;
 * Markdown body = full description (Spanish).
 */
export const ProductSchema = z.object({
  title: z.string(),
  brand: z.string(),
  category: z.enum([
    "tarjetas-graficas",
    "pc-gamer",
    "procesadores",
    "memoria-ram",
    "almacenamiento",
    "monitores",
  ]),
  price: z.number().int(), // COP integer
  compareAtPrice: z.number().int().optional(),
  stock: z.number().int(),
  featured: z.boolean(),
  isNew: z.boolean().optional(),
  images: z.array(z.string()), // local paths /products/<slug>-1.jpg
  shortDescription: z.string().max(160), // Spanish
  specs: z.array(z.object({ label: z.string(), value: z.string() })), // Spanish
});

export type Product = z.infer<typeof ProductSchema> & {
  slug: string;
  body: string;
};

/** Category content model — content/categories.json */
export const CategorySchema = z.object({
  slug: ProductSchema.shape.category,
  name: z.string(),
  description: z.string(),
  image: z.string(),
});

export type Category = z.infer<typeof CategorySchema>;
