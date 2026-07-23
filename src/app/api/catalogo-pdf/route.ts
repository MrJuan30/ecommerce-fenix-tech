import PDFDocument from "pdfkit";
import { BUSINESS, CATEGORY_LABELS } from "@/lib/constants";
import { getAllProducts } from "@/lib/content/products";
import type { Product } from "@/lib/content/schema";
import { formatCOP } from "@/lib/formatters";

export const runtime = "nodejs";

/**
 * Branded PDF catalog — GET downloads `catalogo-fenix-tech.pdf` generated
 * from the live product content (grouped by category).
 */
export async function GET() {
  const products = getAllProducts();

  const doc = new PDFDocument({
    size: "A4",
    margins: { top: 56, bottom: 64, left: 48, right: 48 },
    info: {
      Title: "Fenix Tech — Catálogo de productos",
      Author: BUSINESS.legalName,
    },
  });

  const chunks: Buffer[] = [];
  const done = new Promise<Buffer>((resolve) => {
    doc.on("data", (chunk: Buffer) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
  });

  const INK = "#111111";
  const MUTED = "#5F5F5F";
  const ACCENT = "#F24A00";
  const LINE = "#E7E7E7";
  const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;

  // Header
  doc
    .fontSize(20)
    .fillColor(INK)
    .font("Helvetica-Bold")
    .text("Fenix Tech — Catálogo de productos");
  doc
    .fontSize(10)
    .fillColor(MUTED)
    .font("Helvetica")
    .text(
      `Generado el ${new Date().toLocaleDateString("es-CO", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })}`,
    );
  doc.moveDown(0.5);
  doc
    .moveTo(doc.page.margins.left, doc.y)
    .lineTo(doc.page.margins.left + pageWidth, doc.y)
    .strokeColor(LINE)
    .stroke();
  doc.moveDown(1);

  // Group products by category (declaration order of CATEGORY_LABELS)
  const byCategory = new Map<Product["category"], Product[]>();
  for (const product of products) {
    const list = byCategory.get(product.category) ?? [];
    list.push(product);
    byCategory.set(product.category, list);
  }

  if (products.length === 0) {
    doc
      .fontSize(12)
      .fillColor(MUTED)
      .text("El catálogo se está actualizando. Vuelve muy pronto.");
  }

  for (const category of Object.keys(CATEGORY_LABELS) as Product["category"][]) {
    const items = byCategory.get(category);
    if (!items || items.length === 0) continue;

    if (doc.y > doc.page.height - 140) doc.addPage();

    doc
      .fontSize(14)
      .fillColor(ACCENT)
      .font("Helvetica-Bold")
      .text(CATEGORY_LABELS[category]);
    doc.moveDown(0.4);

    for (const product of items) {
      if (doc.y > doc.page.height - 100) doc.addPage();

      const stockLabel =
        product.stock > 5
          ? "En stock"
          : product.stock >= 1
            ? "Últimas unidades"
            : "Agotado";

      doc
        .fontSize(11)
        .fillColor(INK)
        .font("Helvetica-Bold")
        .text(product.title, { continued: false });
      doc
        .fontSize(10)
        .fillColor(MUTED)
        .font("Helvetica")
        .text(
          `${product.brand}  ·  ${formatCOP(product.price)}  ·  ${stockLabel}`,
        );
      doc.moveDown(0.6);
    }
    doc.moveDown(0.6);
  }

  // Footer on the last page
  doc.moveDown(1);
  doc
    .moveTo(doc.page.margins.left, doc.y)
    .lineTo(doc.page.margins.left + pageWidth, doc.y)
    .strokeColor(LINE)
    .stroke();
  doc.moveDown(0.5);
  doc
    .fontSize(9)
    .fillColor(MUTED)
    .font("Helvetica")
    .text(
      `${BUSINESS.name} · ${BUSINESS.address} · ${BUSINESS.location}\n` +
        `Tel: ${BUSINESS.phoneDisplay} · WhatsApp: +${BUSINESS.whatsapp} · ${BUSINESS.hours}`,
      { align: "left" },
    );

  doc.end();
  const pdf = await done;

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="catalogo-fenix-tech.pdf"',
      "Cache-Control": "no-store",
    },
  });
}
