import BookingButton from "@/components/BookingButton";
import { motion } from "framer-motion";
import bgImg from "@/assets/gallery-bg.webp";

const CTASection = () => {
  return (
    <section className="relative py-24 md:py-32 xl:py-40 overflow-hidden">
      <img loading="lazy"
        src={bgImg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-[50%_65%]"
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
          <p className="text-foreground/90 text-xs md:text-sm mb-8 md:mb-10 max-w-md mx-auto leading-relaxed">
            Hubungi kami sekarang untuk reservasi sesi pemotretan di Tanah Suci.
            Tim kami siap membantu Anda.
          </p>
          <BookingButton href="https://wa.me/966563897583" variant="solid" className="inline-flex w-auto gap-4">
            Booking sekarang
          </BookingButton>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
