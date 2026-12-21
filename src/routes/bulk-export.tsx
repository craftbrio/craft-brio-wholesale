import { createFileRoute } from "@tanstack/react-router";
import { ClipboardList, Globe2, MessageCircle, PackageCheck } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { EnquiryForm } from "@/components/enquiry-form";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/bulk-export")({
  head: () => ({
    meta: [
      { title: "Bulk & Export Enquiries | Craft Brio" },
      { name: "description", content: "Send Craft Brio your product selection, quantities and destination for a wholesale or export enquiry with KB Handicraft, Moradabad." },
      { property: "og:title", content: "Bulk & Export Enquiries | Craft Brio" },
      { property: "og:description", content: "Start a direct wholesale or export conversation with Craft Brio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BulkExportPage,
});

function BulkExportPage() {
  return (
    <>
      <PageIntro
        eyebrow="Bulk & export"
        title="Tell us what you are sourcing"
        description="Share your selected designs, required quantities and destination. Craft Brio will use those details to discuss the products and next steps for your enquiry."
      >
        <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" /> Discuss on WhatsApp</a>
        </Button>
      </PageIntro>

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: ClipboardList, title: "Share your selection", text: "Use any product's quote button, or send us a list of the designs you are interested in." },
            { icon: PackageCheck, title: "Add your requirements", text: "Include quantities, destination and any questions about product details, packaging or shipping." },
            { icon: Globe2, title: "Discuss the order", text: "Continue directly with the Craft Brio team to review your requirements and available next steps." },
          ].map((step, index) => (
            <div key={step.title} className="border border-border bg-card p-7">
              <div className="flex items-center justify-between">
                <step.icon className="h-6 w-6 text-accent" />
                <span className="font-serif text-3xl text-muted-foreground">0{index + 1}</span>
              </div>
              <h2 className="mt-8 text-3xl">{step.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/60">
        <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow text-accent">Your enquiry</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">Start with the details you already have</h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">You do not need to complete a product specification sheet. Select a product, tell us the quantity and destination you have in mind, and add your questions.</p>
            <div className="mt-8 border-l-2 border-accent pl-5">
              <p className="font-serif text-2xl">For wholesale and export buyers</p>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">Importers, distributors, retailers and other bulk buyers are welcome to enquire.</p>
            </div>
          </div>
          <div className="border border-border bg-card p-5 md:p-8">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
