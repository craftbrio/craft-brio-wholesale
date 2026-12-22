import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { SiteMotion } from "@/components/site-motion";
import { QuoteDialog } from "@/components/quote-dialog";
import { Button } from "@/components/ui/button";
import { categoryLabel, getProductBySlug, products } from "@/data/products";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ params }) => {
    const product = getProductBySlug(params.slug);
    const title = product ? `${product.name} | Craft Brio Wholesale` : "Product | Craft Brio";
    const description = product
      ? `Request a wholesale quote for ${product.name} by Craft Brio, KB Handicraft Moradabad.`
      : "Craft Brio wholesale product details.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductDetailPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductDetailPage() {
  const { product } = Route.useLoaderData();
  const related = products.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 3);

  return (
    <>
      <SiteMotion />
      <section className="container-x py-8 md:py-12">
        <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent">
          <ArrowLeft className="h-4 w-4" /> Back to collection
        </Link>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="overflow-hidden border border-border bg-secondary product-shadow">
            <img src={product.image} alt={product.alt} width="900" height="900" fetchPriority="high" className="aspect-[4/3] h-full w-full object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="eyebrow text-accent">{categoryLabel(product.category)}</p>
            <h1 className="mt-4 text-5xl leading-[1.02] md:text-6xl">{product.name}</h1>
            <p className="mt-5 text-lg text-muted-foreground">Wholesale price on request</p>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Available for bulk and export enquiries. Ask the Craft Brio team about current product details, availability, packaging and shipping requirements for this design.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <QuoteDialog product={product} className="w-full bg-accent text-accent-foreground hover:bg-accent/90" />
              <Button asChild size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                <a href={whatsappUrl(product.name)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp about ${product.name}`}>
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </Button>
            </div>
            <div className="mt-10 border-t border-border pt-7">
              <h2 className="text-2xl">What to include in your enquiry</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {["Your required quantity", "Destination country or city", "Product, packaging or shipping questions"].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      {related.length ? (
        <section className="border-t border-border bg-secondary/60">
          <div className="container-x py-16 md:py-24">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-4xl md:text-5xl">More in {categoryLabel(product.category)}</h2>
              <Button asChild variant="link" className="hidden p-0 text-primary sm:inline-flex">
                <Link to="/products" search={{ category: product.category }}>View category <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => <ProductCard key={item.slug} product={item} />)}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

function ProductNotFound() {
  return (
    <div className="container-x py-24 text-center">
      <p className="eyebrow text-accent">Product not found</p>
      <h1 className="mt-4 text-5xl">This design is not in the catalogue</h1>
      <Button asChild className="mt-8 bg-primary text-primary-foreground"><Link to="/products">Browse all products</Link></Button>
    </div>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="container-x py-24 text-center">
      <h1 className="text-4xl">We could not load this product</h1>
      <Button asChild className="mt-8 bg-primary text-primary-foreground"><Link to="/products">Back to collection</Link></Button>
    </div>
  );
}
