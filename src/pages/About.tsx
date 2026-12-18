import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImg from "@/assets/foto/al-ula-5.webp";
import { usePageTitle } from "@/hooks/usePageTitle";

const About = () => {
  usePageTitle("Tentang");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative h-[60vh] xl:h-[70vh] overflow-hidden">
        <img src={heroImg} alt="About Valeoora Art" className="absolute inset-0 w-full h-full object-cover object-[50%_61%]" />
        <div className="absolute inset-0 bg-hero-overlay/60" />
        <div className="relative z-10 flex items-end justify-center h-full px-5 pb-12 md:pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">Kenali Kami</span>
            <h1 className="section-heading text-foreground mt-3">
              Tentang <span className="section-heading-italic">Valeoora Art</span>
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28 xl:py-36">
        <div className="container mx-auto px-6 max-w-2xl xl:max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="font-serif text-3xl md:text-4xl xl:text-5xl text-foreground">
              Valeoora <span className="italic text-accent">Art</span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              Valeoora hadir untuk mengabadikan setiap momen emas dalam hidup Anda dengan sentuhan kualitas premium.
            </p>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
              Kami percaya bahwa setiap detik berharga layak dikenang dalam visual yang tak lekang oleh waktu. Dengan pendekatan artistik, detail yang presisi, dan standar produksi profesional, Valeoora menghadirkan karya yang bukan hanya dokumentasi — tetapi warisan kenangan.
            </p>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed italic">
              Karena bagi kami, momen bukan sekadar terjadi. Ia layak diabadikan dengan sempurna.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
