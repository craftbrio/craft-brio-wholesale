import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";

import { BrandLogo } from "./brand-logo";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="bg-teal-deep text-primary-foreground">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr] md:py-20">
        <div>
          <Link to="/" aria-label="Craft Brio home">
            <BrandLogo inverse />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-7 text-primary-foreground/75">
            Metal, brass, wire and wooden home décor and kitchen pieces for bulk and export buyers.
          </p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-primary-foreground"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp {site.phoneDisplay}
          </a>
        </div>
        <div>
          <p className="eyebrow text-gold">Explore</p>
          <div className="mt-5 flex flex-col items-start gap-3 text-sm text-primary-foreground/80">
            <Link className="hover:text-primary-foreground" to="/products">Products</Link>
            <Link className="hover:text-primary-foreground" to="/bulk-export">Bulk & Export</Link>
            <Link className="hover:text-primary-foreground" to="/about">About Craft Brio</Link>
            <Link className="hover:text-primary-foreground" to="/contact">Contact & quotes</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow text-gold">Visit</p>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-start gap-3 text-sm leading-7 text-primary-foreground/80 hover:text-primary-foreground"
          >
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>{site.address}</span>
          </a>
          <Link
            to="/admin"
            className="mt-6 inline-flex items-center gap-1 text-xs text-primary-foreground/55 hover:text-primary-foreground"
          >
            Admin <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Craft Brio · A brand of KB Handicraft</p>
          <p>Moradabad, Uttar Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}
