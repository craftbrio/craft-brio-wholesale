import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";

import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import { enquirySchema, enquiryStatusSchema } from "./enquiry-schema";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { trap, ...input } = data;

    const { data: inserted, error } = await supabaseAdmin
      .from("enquiries")
      .insert({
        enquiry_type: input.enquiryType,
        product_slug: input.productSlug || null,
        product_name: input.productName || null,
        name: input.name,
        email: input.email,
        phone: input.phone || null,
        company: input.company || null,
        country: input.country || null,
        quantity: input.quantity || null,
        message: input.message,
      })
      .select("id")
      .single();

    if (error || !inserted) {
      console.error("Could not save enquiry", error);
      return {
        ok: false as const,
        error: "We could not save your enquiry. Please try again or contact us on WhatsApp.",
      };
    }

    if (!trap) {
      const lines = [
        `Type: ${input.enquiryType}`,
        input.productName ? `Product: ${input.productName}` : undefined,
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        input.phone ? `Phone / WhatsApp: ${input.phone}` : undefined,
        input.company ? `Company: ${input.company}` : undefined,
        input.country ? `Country: ${input.country}` : undefined,
        input.quantity ? `Required quantity: ${input.quantity}` : undefined,
        "",
        input.message,
      ].filter((line): line is string => line !== undefined);

      const notification = await notifyOwner(
        {
          subject: input.productName
            ? `New Craft Brio quote enquiry: ${input.productName}`
            : "New Craft Brio website enquiry",
          text: lines.join("\n"),
          replyTo: input.email,
        },
        {
          apiKey: process.env["LOVABLE_API_KEY"] ?? "",
          idempotencyKey: `enquiry-${inserted.id}`,
        },
      );
      console.log("owner notification", JSON.stringify(notification));
    }

    return { ok: true as const };
  });

async function assertAdmin(supabase: SupabaseClient<Database>, userId: string) {
  const { data: isAdmin, error } = await supabase.rpc("has_role", {
    _user_id: userId,
    _role: "admin",
  });

  if (error || !isAdmin) {
    throw new Error("Admin access required");
  }
}

export const getAdminEnquiries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);

    const { data, error } = await context.supabase
      .from("enquiries")
      .select(
        "id, created_at, enquiry_type, product_slug, product_name, name, email, phone, company, country, quantity, message, status",
      )
      .order("created_at", { ascending: false })
      .limit(200);

    if (error) {
      console.error("Could not read enquiries", error);
      throw new Error("Could not load enquiries");
    }

    return data ?? [];
  });

export const updateEnquiryStatus = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ id: z.string().uuid(), status: enquiryStatusSchema }).parse(data),
  )
  .middleware([requireSupabaseAuth])
  .handler(async ({ data, context }) => {
    await assertAdmin(context.supabase, context.userId);

    const { error } = await context.supabase
      .from("enquiries")
      .update({ status: data.status, updated_at: new Date().toISOString() })
      .eq("id", data.id);

    if (error) {
      console.error("Could not update enquiry", error);
      throw new Error("Could not update enquiry");
    }

    return { ok: true as const };
  });
