import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Product } from "@/data/types";
import { categoryLabel } from "@/data/products";
import { whatsappUrl } from "@/lib/whatsapp";
import { QuoteDialog } from "./quote-dialog";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <article className="group flex h-full flex-col border border-border bg-card product-shadow transition-transform duration-500 hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none">
      <Link to="/products/$slug" params={{ slug: product.slug }} className="block overflow-hidden border-b border-border bg-secondary">
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={product.image}
            alt={product.alt}
            width="700"
            height="525"
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
          />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-accent">
          {categoryLabel(product.category)}
        </p>
        <h3 className="mt-3 text-2xl leading-tight">
          <Link to="/products/$slug" params={{ slug: product.slug }} className="transition-colors hover:text-accent">
            {product.name}
          </Link>
        </h3>
        <p className="mt-3 text-sm text-muted-foreground">Wholesale price on request</p>
        <div className="mt-auto grid gap-2 pt-5">
          <QuoteDialog product={product} className="w-full bg-primary text-primary-foreground hover:bg-primary/90" />
          <Button asChild variant="outline" className="w-full border-primary/30 text-primary hover:bg-primary/5">
            <a
              href={whatsappUrl(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp about ${product.name}`}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
