import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { getProductBySlug } from "@/data/products";
import { site } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Craft Brio | KB Handicraft, Moradabad" },
      { name: "description", content: "Learn about Craft Brio, the metal, brass, wire and wooden home décor and kitchenware brand of KB Handicraft, Moradabad, India." },
      { property: "og:title", content: "About Craft Brio | KB Handicraft, Moradabad" },
      { property: "og:description", content: "A Moradabad-based wholesale brand for home décor, kitchenware and Indian craft." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const imageOne = getProductBySlug("artisan-brass-home-decor-collection-moradabad")!;
  const imageTwo = getProductBySlug("metal-wire-basket-wooden-black-base-moradabad")!;

  return (
    <>
      <PageIntro
        eyebrow="About Craft Brio"
        title="Indian craft, presented for the modern buyer"
        description="Craft Brio brings together home décor and kitchen pieces in metal, brass, wire and wood for bulk and export buyers."
      />
      <section className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-2 lg:items-center">
        <div className="grid grid-cols-2 gap-4">
          <img src={imageOne.image} alt={imageOne.alt} width="500" height="600" className="aspect-[4/5] h-full w-full object-cover" />
          <img src={imageTwo.image} alt={imageTwo.alt} width="500" height="600" loading="lazy" className="mt-10 aspect-[4/5] h-full w-full object-cover" />
        </div>
        <div>
          <p className="eyebrow text-accent">A KB Handicraft brand</p>
          <h2 className="mt-4 text-4xl leading-tight md:text-5xl">Rooted in Moradabad. Focused on your requirements.</h2>
          <div className="mt-6 space-y-5 text-sm leading-7 text-muted-foreground md:text-base md:leading-8">
            <p>Craft Brio is a brand of KB Handicraft, based in Moradabad, India. We present a varied range of decorative and functional pieces for buyers building home décor and kitchen collections.</p>
            <p>Our catalogue moves between brass décor, wire organisers, wooden serveware and metal accents. The common thread is a warm, material-led approach to everyday spaces.</p>
            <p>For wholesale and export enquiries, we keep the first step direct: choose the designs you are interested in and tell us what you need.</p>
          </div>
          <div className="mt-8 flex items-start gap-3 border-t border-border pt-6 text-sm leading-7 text-muted-foreground">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
            <p>{site.address}</p>
          </div>
        </div>
      </section>
      <section className="craft-surface text-primary-foreground">
        <div className="container-x py-16 md:py-24">
          <p className="eyebrow text-gold">Our material palette</p>
          <h2 className="mt-4 max-w-2xl text-4xl md:text-5xl">Different materials. One considered collection.</h2>
          <div className="mt-10 grid gap-px overflow-hidden border border-primary-foreground/15 bg-primary-foreground/15 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Brass", "Decorative pieces, urlis, serveware, lighting and traditional forms."],
              ["Metal", "Functional accents, holders, stands and decorative home pieces."],
              ["Wire", "Open, practical forms for baskets, organisers and kitchen storage."],
              ["Wood", "Warm serving pieces and natural contrasts within the collection."],
            ].map(([title, text]) => (
              <div key={title} className="bg-teal-deep p-7">
                <h3 className="text-3xl text-gold">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-primary-foreground/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-x py-16 text-center md:py-24">
        <p className="eyebrow text-accent">Start a conversation</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-4xl md:text-5xl">Find the pieces that fit your next collection</h2>
        <Button asChild className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
          <Link to="/products">Browse products <ArrowRight className="h-4 w-4" /></Link>
        </Button>
      </section>
    </>
  );
}
