import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageCircle } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { EnquiryForm } from "@/components/enquiry-form";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Craft Brio | Wholesale Quotes & WhatsApp" },
      { name: "description", content: "Contact Craft Brio in Moradabad for wholesale and export enquiries. Send a quote request or WhatsApp +91 7017889947." },
      { property: "og:title", content: "Contact Craft Brio | Wholesale Quotes" },
      { property: "og:description", content: "Speak with Craft Brio about metal, brass, wire and wooden home décor and kitchenware." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact Craft Brio"
        title="Let’s talk about your next collection"
        description="Send a product or wholesale enquiry, or message Craft Brio directly on WhatsApp. Include the product names and quantities you have in mind."
      />
      <section className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-6">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="group block border border-border bg-card p-6 transition-colors hover:border-accent">
            <MessageCircle className="h-6 w-6 text-accent" />
            <h2 className="mt-5 text-3xl">WhatsApp</h2>
            <p className="mt-2 text-sm text-muted-foreground">{site.phoneDisplay}</p>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-primary group-hover:text-accent">Start a conversation</p>
          </a>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="group block border border-border bg-card p-6 transition-colors hover:border-accent">
            <MapPin className="h-6 w-6 text-accent" />
            <h2 className="mt-5 text-3xl">Moradabad</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{site.address}</p>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-primary group-hover:text-accent">Open in Maps</p>
          </a>
          <div className="border-l-2 border-accent pl-5 text-sm leading-7 text-muted-foreground">
            <p>Craft Brio is a brand of KB Handicraft.</p>
            <p className="mt-2">For product quotes, include the product name, required quantity and destination where possible.</p>
          </div>
        </div>
        <div className="border border-border bg-card p-5 md:p-8">
          <h2 className="text-4xl">Send an enquiry</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">Your message is saved for the Craft Brio team and sent to the project owner as a notification.</p>
          <div className="mt-8"><EnquiryForm enquiryType="contact" /></div>
        </div>
      </section>
    </>
  );
}
