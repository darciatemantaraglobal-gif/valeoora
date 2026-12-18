import BookingButton from "@/components/BookingButton";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import heroImg from "@/assets/hero-1.webp";

const HeroSection = () => {
  return (
    <section className="relative h-[100svh] w-full overflow-hidden">
      <motion.img
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        src={heroImg}
        alt="Valeoora Art Photography"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-hero-overlay/60" />
      <div className="relative z-10 flex items-center justify-center h-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-center px-5"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="inline-block text-[9px] md:text-xs uppercase tracking-[0.4em] text-accent font-medium mb-4 md:mb-6"
          >
            Makkah · Madinah · Al Ula
          </motion.span>
          <h1 className="section-heading text-foreground text-4xl md:text-7xl lg:text-8xl xl:text-9xl mb-3 md:mb-4">
            Valeoora <span className="section-heading-italic">Art</span>
          </h1>
          <p className="text-foreground/60 text-xs md:text-base lg:text-lg max-w-lg mx-auto mb-8 md:mb-10 leading-relaxed px-2 font-serif italic tracking-wide">
            Beyond Perfect Moments
          </p>
          <BookingButton href="https://wa.me/966563897583" variant="solid" className="inline-flex w-auto gap-4">
            Booking sekarang
          </BookingButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer group"
      >
        <span className="text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-foreground/40 group-hover:text-accent transition-colors">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={16} className="text-accent/60" />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default HeroSection;
