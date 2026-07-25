import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="py-16 md:py-24 xl:py-32 bg-background">
      <div className="container mx-auto px-5 md:px-6 max-w-3xl xl:max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
            Tentang Kami
          </span>
          <h2 className="font-serif text-2xl md:text-4xl xl:text-5xl text-foreground mt-3 mb-5 md:mb-6">
            Valeoora <span className="italic text-accent">Art</span>
          </h2>
          <p className="text-muted-foreground text-sm xl:text-base leading-relaxed mb-4 md:mb-5">
            Valeoora hadir untuk mengabadikan setiap momen emas dalam hidup Anda dengan sentuhan kualitas premium.
          </p>
          <p className="text-muted-foreground text-sm xl:text-base leading-relaxed mb-4 md:mb-5">
            Kami percaya bahwa setiap detik berharga layak dikenang dalam visual yang tak lekang oleh waktu.
            Dengan pendekatan artistik, detail yang presisi, dan standar produksi profesional,
            Valeoora menghadirkan karya yang bukan hanya dokumentasi — tetapi <strong className="text-foreground">warisan kenangan</strong>.
          </p>
          <p className="text-accent italic font-serif text-sm">
            Karena bagi kami, momen bukan sekadar terjadi. Ia layak diabadikan dengan sempurna.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
