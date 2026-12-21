import { describe, expect, it } from "vitest";

import { products } from "@/data/products";
import { whatsappUrl } from "@/lib/whatsapp";

describe("Craft Brio catalogue", () => {
  it("contains only unique, usable product entries", () => {
    expect(products).toHaveLength(52);
    expect(new Set(products.map((product) => product.slug)).size).toBe(52);
    expect(new Set(products.map((product) => product.imageFilename)).size).toBe(52);
    expect(products.every((product) => product.name && product.image && product.category)).toBe(true);
    expect(products.some((product) => product.name === "Brand")).toBe(false);
  });

  it("fills the WhatsApp message with the selected product", () => {
    const product = products[0]!;
    const url = new URL(whatsappUrl(product.name));
    expect(url.origin).toBe("https://wa.me");
    expect(url.pathname).toBe("/917017889947");
    expect(url.searchParams.get("text")).toContain(product.name);
  });
});
