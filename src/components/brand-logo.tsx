import logo from "@/assets/craft-brio-logo.jpg.asset.json";

export function BrandLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <img
        src={logo.url}
        alt="Craft Brio logo"
        width="70"
        height="70"
        className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-border"
      />
      <span className="min-w-0 leading-none">
        <span className={`block font-serif text-2xl tracking-tight ${inverse ? "text-primary-foreground" : "text-foreground"}`}>
          Craft Brio
        </span>
        <span className={`mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.16em] ${inverse ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          KB Handicraft
        </span>
      </span>
    </span>
  );
}
