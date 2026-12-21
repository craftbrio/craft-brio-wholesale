import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/enquiry-schema";

const validEnquiry = {
  enquiryType: "quote" as const,
  productSlug: "wood-tray-mango-serving",
  productName: "Mango Wood Serving Tray",
  name: "Aarav Buyer",
  email: "buyer@example.com",
  phone: "+91 98765 43210",
  company: "Example Retail",
  country: "India",
  quantity: "100 pieces",
  message: "Please share wholesale details for this tray.",
  trap: "",
};

describe("enquiry validation", () => {
  it("accepts a product quote with the selected product name", () => {
    const result = enquirySchema.parse(validEnquiry);
    expect(result.productName).toBe("Mango Wood Serving Tray");
    expect(result.quantity).toBe("100 pieces");
  });

  it("rejects an enquiry without a valid email", () => {
    expect(() => enquirySchema.parse({ ...validEnquiry, email: "not-an-email" })).toThrow();
  });

  it("rejects an enquiry without requirements", () => {
    expect(() => enquirySchema.parse({ ...validEnquiry, message: "" })).toThrow();
  });
});
