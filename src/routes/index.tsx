import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Globe2, MessageCircle, PackageCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { MaterialMarquee } from "@/components/material-marquee";
import { SiteMotion } from "@/components/site-motion";
import { categories, categoryLabel, featuredProducts, products } from "@/data/products";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Craft Brio | Wholesale Home Décor & Kitchenware, Moradabad" },
      { name: "description", content: "Explore metal, brass, wire and wooden home décor and kitchenware by Craft Brio. Wholesale and export enquiries from KB Handicraft, Moradabad." },
      { property: "og:title", content: "Craft Brio | Crafted for Wholesale & Export" },
      { property: "og:description", content: "Browse the Craft Brio collection and request a wholesale quote directly from Moradabad, India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const categoryCards = categories.slice(0, 5).map((category) => ({
    category,
    product: products.find((item) => item.category === category)!,
    count: products.filter((item) => item.category === category).length,
  }));

  return (
    <>
      <SiteMotion />
      <section className="relative overflow-hidden bg-[#22110b] text-[#f7f1e8]">
        <div
          data-hero-photo
          className="relative h-[22rem] w-full overflow-hidden sm:h-[28rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%]"
        >
          <img
            src="/images/craft-brio-home-hero.jpg"
            alt="Handcrafted brass, metal and wooden home décor and tableware by Craft Brio, Moradabad"
            width="1400"
            height="1000"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#22110b] via-[#22110b]/45 to-transparent lg:bg-gradient-to-r lg:from-[#22110b] lg:via-[#22110b]/60 lg:to-transparent"
          />
        </div>

        <div className="container-x relative z-10 py-12 sm:py-16 lg:py-24 xl:py-28">
          <div className="max-w-2xl lg:max-w-[60%]">
            <p className="eyebrow text-[#c9a96e]">Wholesale & export · Moradabad, India</p>
            <h1
              data-hero-heading
              className="mt-5 font-serif text-4xl uppercase leading-[0.98] tracking-[0.02em] text-[#f7f1e8] sm:text-5xl md:text-6xl lg:text-[4.5rem]"
            >
              Brass, metal &amp; wood décor,{" "}
              <em className="font-normal text-[#d4af37]">crafted for the world.</em>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#f7f1e8]/80 md:text-lg md:leading-8">
              Home décor and kitchen pieces by KB Handicraft, made for bulk and export buyers. Browse the collection and start a direct conversation with our team.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="bg-[#e27d33] text-white hover:bg-[#e27d33]/90"
              >
                <Link to="/products">
                  Explore the collection <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-[#c9a96e]/50 bg-[#22110b]/60 text-[#f7f1e8] hover:border-[#d4af37] hover:bg-[#c9a96e]/15 hover:text-[#f7f1e8]"
              >
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp us
                </a>
              </Button>
            </div>
            <div
              data-hero-badge
              className="mt-10 inline-flex items-center gap-4 border border-[#c9a96e]/35 bg-[#22110b]/85 px-5 py-3 backdrop-blur-sm"
            >
              <p className="font-serif text-2xl text-[#d4af37]">52 designs</p>
              <span className="h-5 w-px bg-[#c9a96e]/30" aria-hidden="true" />
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[#f7f1e8]/85">
                Across 10 categories
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="container-x grid grid-cols-2 divide-x divide-border text-center md:grid-cols-4">
          {[
            ["52", "Catalogue designs"],
            ["4", "Material families"],
            ["Bulk & export", "Buyer enquiries"],
            ["Moradabad", "Based in India"],
          ].map(([value, label]) => (
            <div key={label} className="px-3 py-7 md:py-9">
              <p data-count-to={/^\d+$/.test(value ?? "") ? value : undefined} className="font-serif text-3xl md:text-4xl">{value}</p>
              <p className="mt-2 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-accent">Product range</p>
            <h2 className="mt-3 text-4xl leading-tight md:text-6xl">Explore by category</h2>
          </div>
          <Button asChild variant="link" className="h-auto justify-start p-0 text-primary">
            <Link to="/products">View full catalogue <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categoryCards.map(({ category, product, count }, index) => (
            <Link
              data-reveal
              key={category}
              to="/products"
              search={{ category }}
              className={`category-motion group relative block overflow-hidden bg-secondary ${index === 0 ? "sm:col-span-2 lg:row-span-2" : ""}`}
            >
              <img
                src={product.image}
                alt={`${categoryLabel(category)} by Craft Brio`}
                loading="lazy"
                width="600"
                height="500"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.06] motion-reduce:transform-none motion-reduce:transition-none ${index === 0 ? "aspect-[4/3] lg:h-full lg:aspect-auto" : "aspect-[4/3]"}`}
              />
              <div className="category-caption absolute inset-x-0 bottom-0 bg-linear-to-t from-charcoal/90 to-transparent p-5 text-primary-foreground">
                <p className="font-serif text-2xl md:text-3xl">{categoryLabel(category)}</p>
                <p className="mt-1 text-xs text-primary-foreground/75">{count} {count === 1 ? "design" : "designs"}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <MaterialMarquee />

      <section className="craft-surface text-primary-foreground">
        <div className="container-x grid gap-10 py-20 md:grid-cols-2 md:py-28">
          <div data-about-parallax>
            <p className="eyebrow text-gold">About Craft Brio</p>
            <h2 data-word-heading className="mt-4 text-4xl leading-tight md:text-6xl">A Moradabad craft brand, ready for your next collection.</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-primary-foreground/75">
            <p data-reveal className="about-copy-reveal">
              Craft Brio is the home décor and kitchenware brand of KB Handicraft. Our range brings together metal, brass, wire and wood across decorative pieces, serveware, organisers and lighting.
            </p>
            <p data-reveal className="about-copy-reveal">
              We keep buying simple: browse the designs, tell us your quantities and destination, and speak directly with our team about your requirements.
            </p>
            <Button asChild variant="link" className="h-auto p-0 text-gold hover:text-primary-foreground">
              <Link to="/about">Read about us <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <p className="eyebrow text-accent">Featured catalogue</p>
        <h2 className="mt-3 text-4xl md:text-6xl">A closer look at the collection</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </section>

      <section className="border-t border-border bg-secondary/60">
        <div className="container-x py-20 md:py-28">
          <div className="max-w-2xl">
            <p className="eyebrow text-accent">From selection to conversation</p>
            <h2 className="mt-3 text-4xl md:text-6xl">A simpler way to start a wholesale enquiry</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: PackageCheck, title: "Choose your designs", text: "Browse by category and open any product to begin with its name already included in your enquiry." },
              { icon: Globe2, title: "Share your requirements", text: "Tell us your required quantity, destination and any product, packaging or shipping questions." },
              { icon: MessageCircle, title: "Speak with Craft Brio", text: "Use the quote form or WhatsApp to discuss the selected products and next steps with our team." },
            ].map((step, index) => (
              <div data-reveal key={step.title} className="border border-border bg-card p-7">
                <div className="flex items-center justify-between">
                  <step.icon className="h-6 w-6 text-accent" aria-hidden="true" />
                  <span className="font-serif text-3xl text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="mt-8 text-3xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-border pt-8 md:flex-row md:items-center">
            <p className="max-w-xl text-sm leading-7 text-muted-foreground">Have a product list ready? Send it directly to Craft Brio on WhatsApp at {site.phoneDisplay}.</p>
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">Start on WhatsApp <ArrowRight className="h-4 w-4" /></a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
