import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { bundle } from "@/lib/bundle";
import { cn } from "@/lib/utils";

/** Promo bundling ringkas yang mengarah ke Pricelist. */
const BundleBanner = ({ className }: { className?: string }) => (
  <Link
    to="/pricelist"
    className={cn(
      "group flex items-center justify-between gap-4 rounded-2xl border border-accent/40 bg-accent/10 p-4 md:p-6 transition-colors duration-300 hover:border-accent hover:bg-accent/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
      className,
    )}
  >
    <span className="block">
      <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{bundle.saving}</span>
      <span className="mt-3 block font-serif text-lg md:text-xl text-foreground">{bundle.title}</span>
      <span className="mt-1 block text-xs md:text-sm leading-relaxed text-muted-foreground">
        {bundle.locations.join(" + ")}, mulai <span className="whitespace-nowrap text-foreground">{bundle.prices[0].price}</span>
      </span>
    </span>
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
      <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
    </span>
  </Link>
);

export default BundleBanner;
