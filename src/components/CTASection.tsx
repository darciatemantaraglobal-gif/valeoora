import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import heroImg from "@/assets/hero-2.jpg";

const CTASection = () => {
  return (
    <section className="relative py-24 md:py-32 xl:py-40 overflow-hidden">
      <img
        src={heroImg}
        alt="CTA background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-hero-overlay/70" />
      <div className="relative z-10 container mx-auto px-5 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
            Siap memulai?
          </span>
          <h2 className="font-serif text-2xl md:text-5xl xl:text-6xl text-foreground mt-4 mb-3 md:mb-4">
            Abadikan Momen <span className="italic text-accent">Berharga</span> Anda
          </h2>
          <p className="text-foreground/50 text-xs md:text-sm mb-8 md:mb-10 max-w-md mx-auto leading-relaxed">
            Hubungi kami sekarang untuk reservasi sesi pemotretan di Tanah Suci.
            Tim kami siap membantu Anda.
          </p>
          <motion.a
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/6285189186255"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 md:px-10 py-3.5 md:py-4 border border-accent/60 text-accent text-[10px] md:text-xs uppercase tracking-[0.25em] font-semibold rounded-full transition-all duration-500 hover:border-accent hover:bg-accent/10 active:bg-accent/5"
          >
            Booking Now
            <ArrowUpRight size={14} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
