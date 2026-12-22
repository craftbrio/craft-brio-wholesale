import { Link } from "@tanstack/react-router";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";

import { BrandLogo } from "./brand-logo";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";

const links = [
  { to: "/products", label: "Products" },
  { to: "/bulk-export", label: "Bulk & Export" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="hidden bg-primary text-primary-foreground md:block">
        <div className="container-x flex h-9 items-center justify-between gap-6 text-xs">
          <p className="tracking-wide">Wholesale & export · Moradabad, India</p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold transition-colors hover:text-gold"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {site.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="header-main container-x flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="Craft Brio home" onClick={() => setOpen(false)}>
          <BrandLogo />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-foreground/75 transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden bg-accent text-accent-foreground hover:bg-accent/90 sm:inline-flex">
            <Link to="/contact">Request a Quote</Link>
          </Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center border border-border bg-background lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-border bg-background lg:hidden" aria-label="Mobile navigation">
          <div className="container-x flex flex-col py-3">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="border-b border-border py-4 text-base font-medium last:border-0"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="mt-3 bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/contact" onClick={() => setOpen(false)}>
                Request a Quote
              </Link>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
