import { Instagram, Mail, MessageCircle } from "lucide-react";
import logoV from "@/assets/logo-v.png";

const Footer = () => {
  return (
    <footer className="bg-charcoal py-10 md:py-12 xl:py-16 border-t border-border/30">
      <div className="container mx-auto px-5 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-8 md:mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <img src={logoV} alt="Valeoora" className="w-12 h-12 md:w-14 md:h-14 object-contain rounded-lg" />
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-medium mb-3 md:mb-4">Kontak</h4>
            <div className="space-y-2 text-xs md:text-sm text-foreground/70">
              <p>valeooraksa@gmail.com</p>
              <p>Makkah, Madinah, Al Ula</p>
              <a
                href="https://wa.me/6285189186255"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-accent hover:text-accent/80 transition-colors"
              >
                <MessageCircle size={14} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-medium mb-3 md:mb-4">Ikuti Kami</h4>
            <div className="flex flex-col gap-2">
              <a
                href="https://instagram.com/valeoora.art"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-foreground/60 hover:text-accent transition-colors text-xs md:text-sm"
                aria-label="Instagram"
              >
                <Instagram size={16} />
                <span>@valeoora.art</span>
              </a>
              <a
                href="mailto:valeooraksa@gmail.com"
                className="flex items-center gap-2 text-foreground/60 hover:text-accent transition-colors text-xs md:text-sm"
              >
                <Mail size={16} />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/20 pt-5 md:pt-6 text-center">
          <p className="text-foreground/30 text-[10px] md:text-xs">
            © {new Date().getFullYear()} Valeoora Art. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
