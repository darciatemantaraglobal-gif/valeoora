import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import BookingButton from "@/components/BookingButton";
import PhotoMosaic from "@/components/PhotoMosaic";
import Lightbox from "@/components/Lightbox";
import { services, type ServiceData } from "@/lib/serviceData";
import { usePageTitle } from "@/hooks/usePageTitle";
import heroImg from "@/assets/wedding-4.webp";

// Layanan tanpa foto otomatis muncul lagi setelah galleryImages-nya diisi.
const servicesWithPhotos = services.filter((s) => s.galleryImages.length > 0);

const Portfolio = () => {
  usePageTitle("Portfolio");
  const [opened, setOpened] = useState<{ service: ServiceData; img: string } | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[50vh] md:h-[60vh] xl:h-[70vh] overflow-hidden">
        <img src={heroImg} alt="Portfolio" className="absolute inset-0 w-full h-full object-cover object-[48%_55%]" />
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
      {servicesWithPhotos.map((service, sectionIdx) => (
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

            <PhotoMosaic
              photos={service.galleryImages}
              title={service.title}
              onSelect={(img) => setOpened({ service, img })}
              className="auto-rows-[180px] md:auto-rows-[280px] xl:auto-rows-[400px]"
            />

              {/* Booking Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`mt-6 ${sectionIdx % 2 !== 0 ? "text-right" : "text-left"}`}
              >
                <BookingButton href={`https://wa.me/966563897583?text=${encodeURIComponent(
                    `Assalamualaikum, saya tertarik untuk booking sesi *${service.title}*.\n\nMohon info lebih lanjut mengenai ketersediaan jadwal dan detail paketnya. Terima kasih 🙏`
                  )}`} className="inline-flex w-auto gap-4">
                  Booking sekarang
                </BookingButton>
              </motion.div>
          </div>
        </section>
      ))}

      <Footer />

      {opened && (
        <Lightbox
          photos={opened.service.galleryImages}
          current={opened.img}
          title={opened.service.title}
          onChange={(img) => setOpened({ service: opened.service, img })}
          onClose={() => setOpened(null)}
        />
      )}
    </div>
  );
};

export default Portfolio;
