import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Product } from "@/data/types";
import { EnquiryForm } from "./enquiry-form";

export function QuoteDialog({ product, className }: { product?: Product | undefined; className?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button data-quote-pulse className={className ?? "bg-accent text-accent-foreground hover:bg-accent/90"}>
          Request a Quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-background sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-3xl">Request a wholesale quote</DialogTitle>
          <DialogDescription className="leading-6">
            Tell us what you need. Your product selection and contact details go directly to the Craft Brio team.
          </DialogDescription>
        </DialogHeader>
        <EnquiryForm product={product} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
