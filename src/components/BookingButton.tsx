import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface BookingButtonProps {
  href: string;
  children: React.ReactNode;
  /** "solid" untuk aksi utama halaman, "soft" untuk tombol yang berulang di tiap kartu. */
  variant?: "solid" | "soft";
  /** "sm" untuk menu navigasi. */
  size?: "sm" | "md";
  onClick?: () => void;
  className?: string;
}

const styles = {
  solid: {
    button: "bg-accent text-accent-foreground hover:shadow-[0_8px_30px_hsl(var(--accent)/0.35)]",
    icon: "bg-accent-foreground text-accent",
  },
  soft: {
    button: "border border-accent/30 bg-accent/10 text-foreground hover:bg-accent hover:border-accent hover:text-accent-foreground",
    icon: "bg-accent text-accent-foreground group-hover/btn:bg-accent-foreground group-hover/btn:text-accent",
  },
};

const BookingButton = ({ href, children, variant = "soft", size = "md", onClick, className }: BookingButtonProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    onClick={onClick}
    className={cn(
      "group/btn flex w-full items-center justify-between gap-2 rounded-full py-1.5 pl-5 pr-1.5 text-[13px] font-semibold whitespace-nowrap transition-all duration-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
      size === "sm" && "py-1 pl-4 pr-1 text-xs",
      styles[variant].button,
      className,
    )}
  >
    {children}
    <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300", size === "sm" && "h-6 w-6", styles[variant].icon)}>
      <ArrowUpRight size={size === "sm" ? 13 : 16} aria-hidden="true" className="transition-transform duration-300 group-hover/btn:rotate-45" />
    </span>
  </a>
);

export default BookingButton;
