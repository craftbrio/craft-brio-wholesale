import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { z } from "zod";

import { ProductCard } from "@/components/product-card";
import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { categories, categoryLabel, products } from "@/data/products";

export const Route = createFileRoute("/products/")({
  validateSearch: z.object({
    q: z.string().optional(),
    category: z.string().optional(),
  }),
  head: () => ({
    meta: [
      { title: "Wholesale Product Catalogue | Craft Brio" },
      { name: "description", content: "Browse Craft Brio's wholesale metal, brass, wire and wooden décor, kitchenware, trays, baskets and lighting. Search and filter the collection." },
      { property: "og:title", content: "Craft Brio Wholesale Product Catalogue" },
      { property: "og:description", content: "Explore 52 Craft Brio designs and request a quote for your selected products." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const query = search.q ?? "";
  const activeCategory = search.category ?? "";
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const matchesCategory = !activeCategory || product.category === activeCategory;
    const haystack = `${product.name} ${product.category} ${product.alt} ${product.imageFilename}`.toLowerCase();
    return matchesCategory && (!normalizedQuery || haystack.includes(normalizedQuery));
  });

  return (
    <>
      <PageIntro
        eyebrow="The Craft Brio collection"
        title="Wholesale designs for considered spaces"
        description="Browse metal, brass, wire and wooden pieces for home décor and kitchen collections. Every product can be added to a quote enquiry or discussed directly on WhatsApp."
      />
      <section className="container-x py-10 md:py-14">
        <div className="border border-border bg-card p-4 md:p-5">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="relative">
              <label htmlFor="product-search" className="sr-only">Search products</label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                id="product-search"
                type="search"
                value={query}
                onChange={(event) => navigate({
                  to: ".",
                  replace: true,
                  search: (previous) => ({ ...previous, q: event.target.value || undefined }),
                })}
                placeholder="Search by product, material or category"
                className="h-12 border-0 bg-secondary pl-11"
              />
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <SlidersHorizontal className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{filtered.length} of {products.length} designs</span>
            </div>
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2" aria-label="Filter by category">
            <button
              type="button"
              aria-pressed={!activeCategory}
              onClick={() => navigate({ to: ".", search: (previous) => ({ ...previous, category: undefined }) })}
              className={`shrink-0 border px-4 py-2 text-xs font-semibold transition-colors ${!activeCategory ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary"}`}
            >
              All products
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => navigate({
                  to: ".",
                  search: (previous) => ({ ...previous, category: activeCategory === category ? undefined : category }),
                })}
                className={`shrink-0 border px-4 py-2 text-xs font-semibold transition-colors ${activeCategory === category ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background hover:border-primary"}`}
              >
                {categoryLabel(category)}
              </button>
            ))}
          </div>
        </div>

        {filtered.length ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product, index) => <ProductCard key={product.slug} product={product} priority={index < 3} />)}
          </div>
        ) : (
          <div className="mt-10 border border-border bg-card px-6 py-20 text-center">
            <h2 className="text-4xl">No matching designs</h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted-foreground">Try a different search or clear the category filter to see the full collection.</p>
            <Button
              className="mt-6 bg-primary text-primary-foreground"
              onClick={() => navigate({ to: ".", search: {} })}
            >
              <X className="h-4 w-4" /> Clear filters
            </Button>
          </div>
        )}
      </section>
    </>
  );
}
