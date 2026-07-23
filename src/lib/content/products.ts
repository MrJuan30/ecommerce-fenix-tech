import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import {
  CategorySchema,
  ProductSchema,
  type Category,
  type Product,
} from "./schema";

/**
 * Product catalog reader — design.md §7.4 (binding API contract).
 * Reads `content/products/*.md` at build time, Zod-validates every file,
 * and throws a clear error when a file is invalid.
 */

const PRODUCTS_DIR = path.join(process.cwd(), "content", "products");

let cache: Product[] | null = null;

function loadProducts(): Product[] {
  if (cache) return cache;

  // The content agent owns `content/**`. While the catalog is empty/missing,
  // return an empty list instead of crashing the build.
  if (!fs.existsSync(PRODUCTS_DIR)) {
    cache = [];
    return cache;
  }

  const files = fs
    .readdirSync(PRODUCTS_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"));

  cache = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(PRODUCTS_DIR, file), "utf8");
    const { data, content } = matter(raw);

    const parsed = ProductSchema.safeParse(data);
    if (!parsed.success) {
      const issues = parsed.error.issues
        .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
        .join("\n");
      throw new Error(
        `Producto inválido en content/products/${file}:\n${issues}`,
      );
    }

    return { ...parsed.data, slug, body: content.trim() };
  });

  return cache;
}

export function getAllProducts(): Product[] {
  return loadProducts();
}

export function getProductBySlug(slug: string): Product | null {
  return loadProducts().find((product) => product.slug === slug) ?? null;
}

export function getFeaturedProducts(): Product[] {
  return loadProducts().filter((product) => product.featured);
}

/** Same category first, then others — design.md §7.4. */
export function getRelatedProducts(product: Product, n = 4): Product[] {
  const others = loadProducts().filter((p) => p.slug !== product.slug);
  const sameCategory = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  return [...sameCategory, ...rest].slice(0, n);
}

export function getAllSlugs(): string[] {
  return loadProducts().map((product) => product.slug);
}

const CATEGORIES_FILE = path.join(process.cwd(), "content", "categories.json");

let categoriesCache: Category[] | null = null;

/**
 * Category reader — content/categories.json.
 * Tolerates both a top-level array and a `{ "categories": [...] }` wrapper
 * (Decap file collections serialize the latter).
 */
export function getCategories(): Category[] {
  if (categoriesCache) return categoriesCache;
  if (!fs.existsSync(CATEGORIES_FILE)) {
    categoriesCache = [];
    return categoriesCache;
  }
  const raw = JSON.parse(fs.readFileSync(CATEGORIES_FILE, "utf8")) as unknown;
  const list = Array.isArray(raw)
    ? raw
    : ((raw as { categories?: unknown[] }).categories ?? []);
  categoriesCache = z.array(CategorySchema).parse(list);
  return categoriesCache;
}
