import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Product } from "@/data/types";
import { submitEnquiry } from "@/lib/enquiries.functions";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";

type EnquiryFormProps = {
  product?: Product | undefined;
  enquiryType?: "quote" | "contact";
  onSuccess?: () => void;
};

export function EnquiryForm({ product, enquiryType = "quote", onSuccess }: EnquiryFormProps) {
  const queryClient = useQueryClient();
  const submit = useServerFn(submitEnquiry);
  const defaultValues: EnquiryInput = {
    enquiryType,
    productSlug: product?.slug ?? "",
    productName: product?.name ?? "",
    name: "",
    email: "",
    phone: "",
    company: "",
    country: "",
    quantity: "",
    message: product
      ? `I would like a wholesale quote for ${product.name}. Please share product and order details.`
      : "",
    trap: "",
  };
  const form = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues,
  });
  const mutation = useMutation({
    mutationFn: (data: EnquiryInput) => submit({ data }),
    onSuccess: (result) => {
      if (!result.ok) {
        form.setError("root", { message: result.error });
        return;
      }
      toast.success("Your enquiry has been sent to Craft Brio.");
      form.reset(defaultValues);
      onSuccess?.();
      void queryClient.invalidateQueries({ queryKey: ["admin-enquiries"] });
    },
    onError: () => {
      form.setError("root", {
        message: "We could not send your enquiry. Please try again or contact us on WhatsApp.",
      });
    },
  });

  const onSubmit = form.handleSubmit((values) => mutation.mutate(values));

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <input type="hidden" {...form.register("enquiryType")} />
      <input type="hidden" {...form.register("productSlug")} />
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company-website">Website</label>
        <input id="company-website" type="text" tabIndex={-1} autoComplete="off" {...form.register("trap")} />
      </div>

      {product ? (
        <div>
          <Label htmlFor="product-name">Product</Label>
          <Input id="product-name" readOnly className="mt-2 bg-secondary" {...form.register("productName")} />
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="enquiry-name">Name *</Label>
          <Input id="enquiry-name" autoComplete="name" className="mt-2" {...form.register("name")} />
          {form.formState.errors.name ? <p className="mt-1 text-xs text-destructive">{form.formState.errors.name.message}</p> : null}
        </div>
        <div>
          <Label htmlFor="enquiry-email">Email *</Label>
          <Input id="enquiry-email" type="email" autoComplete="email" className="mt-2" {...form.register("email")} />
          {form.formState.errors.email ? <p className="mt-1 text-xs text-destructive">{form.formState.errors.email.message}</p> : null}
        </div>
        <div>
          <Label htmlFor="enquiry-phone">Phone / WhatsApp</Label>
          <Input id="enquiry-phone" type="tel" autoComplete="tel" className="mt-2" {...form.register("phone")} />
          {form.formState.errors.phone ? <p className="mt-1 text-xs text-destructive">{form.formState.errors.phone.message}</p> : null}
        </div>
        <div>
          <Label htmlFor="enquiry-company">Company</Label>
          <Input id="enquiry-company" autoComplete="organization" className="mt-2" {...form.register("company")} />
        </div>
        <div>
          <Label htmlFor="enquiry-country">Country</Label>
          <Input id="enquiry-country" autoComplete="country-name" className="mt-2" {...form.register("country")} />
        </div>
        <div>
          <Label htmlFor="enquiry-quantity">Required quantity</Label>
          <Input id="enquiry-quantity" placeholder="Your estimated quantity" className="mt-2" {...form.register("quantity")} />
        </div>
      </div>
      <div>
        <Label htmlFor="enquiry-message">Your requirements *</Label>
        <Textarea id="enquiry-message" rows={5} className="mt-2" {...form.register("message")} />
        {form.formState.errors.message ? <p className="mt-1 text-xs text-destructive">{form.formState.errors.message.message}</p> : null}
      </div>
      {form.formState.errors.root ? (
        <p role="alert" className="border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {form.formState.errors.root.message}
        </p>
      ) : null}
      <Button type="submit" disabled={mutation.isPending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
        {mutation.isPending ? "Sending enquiry…" : "Send enquiry"}
      </Button>
      <p className="text-center text-xs leading-5 text-muted-foreground">
        Your enquiry is saved for the Craft Brio team. You can also continue on WhatsApp.
      </p>
    </form>
  );
}
