import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-5 py-20">
      <div className="max-w-md text-center">
        <p className="eyebrow text-accent">404</p>
        <h1 className="mt-4 text-5xl">This page could not be found</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          The page may have moved. Explore the Craft Brio collection or return home.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/products" className="bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">View products</Link>
          <Link to="/" className="border border-border px-5 py-3 text-sm font-semibold">Go home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-5 py-20">
      <div className="max-w-md text-center">
        <h1 className="text-4xl">This page did not load</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          Please try again. If the problem continues, contact Craft Brio on WhatsApp.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            Try again
          </button>
          <Link to="/" className="border border-border px-5 py-3 text-sm font-semibold">Go home</Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Craft Brio | Wholesale Home Décor & Kitchenware, Moradabad" },
      { name: "description", content: "Craft Brio by KB Handicraft supplies metal, brass, wire and wooden home décor and kitchen items to bulk and export buyers." },
      { name: "author", content: "Craft Brio" },
      { property: "og:site_name", content: "Craft Brio" },
      { property: "og:title", content: "Craft Brio | Wholesale Home Décor & Kitchenware" },
      { property: "og:description", content: "Explore Craft Brio's wholesale collection and request a quote from KB Handicraft, Moradabad." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@400;500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-background focus:p-3">Skip to content</a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div data-scroll-progress aria-hidden="true" className="motion-scroll-progress" />
      <SiteHeader />
      <main id="main"><Outlet /></main>
      <SiteFooter />
      <Toaster position="top-center" />
    </QueryClientProvider>
  );
}
