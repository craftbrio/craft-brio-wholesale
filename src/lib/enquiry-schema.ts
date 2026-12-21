import { z } from "zod";

const optionalText = (max: number) => z.string().trim().max(max).optional();

export const enquirySchema = z.object({
  enquiryType: z.enum(["quote", "contact"]),
  productSlug: optionalText(180),
  productName: optionalText(180),
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: optionalText(40).refine(
    (value) => !value || /^[0-9+()\-\s.]{7,40}$/.test(value),
    "Please enter a valid phone or WhatsApp number",
  ),
  company: optionalText(120),
  country: optionalText(100),
  quantity: optionalText(80),
  message: z.string().trim().min(5, "Please tell us what you need").max(1500),
  trap: optionalText(200),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const enquiryStatusSchema = z.enum(["new", "contacted", "closed"]);
export type EnquiryStatus = z.infer<typeof enquiryStatusSchema>;
