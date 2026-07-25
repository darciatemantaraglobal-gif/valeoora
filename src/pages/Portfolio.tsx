import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import { services } from "@/lib/serviceData";
import { MessageCircle } from "lucide-react";
import hero2 from "@/assets/hero-2.jpg";

const Portfolio = () => {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[50vh] md:h-[60vh] xl:h-[70vh] overflow-hidden">
        <img src={hero2} alt="Portfolio" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay/60" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center px-5"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
              Karya Kami
            </span>
            <h1 className="section-heading text-foreground mt-3 text-3xl md:text-5xl lg:text-7xl">
              Portfolio <span className="section-heading-italic">Gallery</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Portfolio per layanan */}
      {services.map((service, sectionIdx) => (
        <section
          key={service.slug}
          className={`py-14 md:py-20 xl:py-28 ${sectionIdx % 2 === 0 ? "bg-background" : "bg-secondary"}`}
        >
          <div className="container mx-auto px-5 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`mb-8 md:mb-10 ${sectionIdx % 2 !== 0 ? "text-right" : "text-left"}`}
            >
              <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
                {String(sectionIdx + 1).padStart(2, "0")}
              </span>
              <h2 className="font-serif text-2xl md:text-4xl text-foreground mt-2">
                {service.title}
              </h2>
              <p className="text-muted-foreground text-xs md:text-sm mt-2">{service.description}</p>
            </motion.div>

            {/* Mosaic grid */}
            {(() => {
              const photos = service.galleryImages;
              const count = Math.min(photos.length, 6);
              const usesSixGrid = count === 6;

              const spanClasses5 = [
                "col-span-4 row-span-2",
                "col-span-2 row-span-1",
                "col-span-2 row-span-1",
                "col-span-3 row-span-1",
                "col-span-3 row-span-1",
              ];

              const spanClasses6 = [
                "col-span-3 row-span-2",
                "col-span-3 row-span-1",
                "col-span-2 row-span-1",
                "col-span-2 row-span-1",
                "col-span-2 row-span-1",
                "col-span-3 row-span-1",
              ];

              const spanClasses = usesSixGrid ? spanClasses6 : spanClasses5;

              return (
                <div className="grid grid-cols-6 gap-0 auto-rows-[140px] md:auto-rows-[200px] xl:auto-rows-[280px]">
                  {photos.slice(0, count).map((img, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.5 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setLightboxImg(img)}
                      className={`${spanClasses[i]} overflow-hidden cursor-pointer group`}
                    >
                      <img
                        src={img}
                        alt={`${service.title} ${i + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </motion.div>
                  ))}
                </div>
              );
            })()}

              {/* Booking Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`mt-6 ${sectionIdx % 2 !== 0 ? "text-right" : "text-left"}`}
              >
                <a
                  href={`https://wa.me/966564616159?text=${encodeURIComponent(
                    `Assalamualaikum, saya tertarik untuk booking sesi *${service.title}*.\n\nMohon info lebih lanjut mengenai ketersediaan jadwal dan detail paketnya. Terima kasih 🙏`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-accent/40 text-accent text-[10px] uppercase tracking-[0.25em] font-medium rounded-full transition-all duration-300 hover:border-accent hover:bg-accent/10"
                >
                  <MessageCircle size={13} />
                  Booking Now
                </a>
              </motion.div>
          </div>
        </section>
      ))}

      <Footer />

      {/* Lightbox */}
      {lightboxImg && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setLightboxImg(null)}
        >
          <motion.img
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            src={lightboxImg}
            alt="Preview"
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
          />
          <span className="absolute top-6 right-6 text-foreground/60 text-xs uppercase tracking-widest">
            Tap untuk tutup
          </span>
        </motion.div>
      )}
    </div>
  );
};

export default Portfolio;
