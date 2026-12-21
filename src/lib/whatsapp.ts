import { site } from "./site";

export function whatsappUrl(productName?: string) {
  const message = productName
    ? `Hello Craft Brio, I would like a wholesale quote for ${productName}. Please share product and order details.`
    : "Hello Craft Brio, I would like to discuss a wholesale or export enquiry.";

  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
