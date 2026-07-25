import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getServiceBySlug } from "@/lib/serviceData";
import NotFound from "./NotFound";

const ServiceDetail = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  if (!service) return <NotFound />;

  const waText = encodeURIComponent(
    `Assalamualaikum, saya tertarik untuk booking sesi *${service.title}*.\n\nMohon info lebih lanjut mengenai ketersediaan jadwal dan detail paketnya. Terima kasih 🙏`
  );

  // Layout pattern for 5 images: mosaic style
  const layoutClasses = [
    "col-span-2 row-span-2 aspect-[4/5]",   // big left
    "col-span-1 aspect-square",               // top right small
    "col-span-1 aspect-square",               // mid right small
    "col-span-1 aspect-[3/4]",                // bottom left tall
    "col-span-1 aspect-[4/3]",                // bottom right wide
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Cover */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          src={service.coverImage}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-6 pb-10 md:pb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <button
              onClick={() => navigate('/', { state: { scrollTo: 'services' } })}
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-accent font-medium mb-4 hover:text-accent/80 transition-colors"
            >
              <ArrowLeft size={14} />
              Kembali
            </button>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground">
              {service.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left: Description + Gallery */}
            <div className="lg:col-span-3 space-y-10">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-xl"
              >
                {service.longDescription}
              </motion.p>

              {/* Gallery Mosaic */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
                {service.galleryImages.slice(0, 5).map((img, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setLightboxImg(img)}
                    className={`overflow-hidden rounded-xl cursor-pointer group ${
                      i === 0
                        ? "col-span-2 aspect-[16/10] md:col-span-2 md:row-span-2 md:aspect-[4/5]"
                        : i <= 2
                        ? "aspect-[3/4]"
                        : "aspect-[3/4] md:aspect-[3/4]"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${service.title} - ${i + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Pricing Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="sticky top-28 space-y-6">
                {/* Price Card */}
                <div className="rounded-2xl border border-accent/30 bg-card p-6 md:p-8">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
                    Harga
                  </span>
                  <div className="mt-4 space-y-4">
                    {service.prices.map((p) => (
                      <div key={p.label} className="flex items-baseline justify-between gap-4">
                        <span className="text-sm text-muted-foreground">{p.label}</span>
                        <span className="font-serif text-xl md:text-2xl text-foreground">{p.price}</span>
                      </div>
                    ))}
                  </div>

                  {service.excludes && service.excludes.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-border/40">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                        Exclude
                      </span>
                      <ul className="mt-2 space-y-1.5">
                        {service.excludes.map((ex, i) => (
                          <li key={i} className="text-xs text-muted-foreground/80">• {ex}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-6 pt-4 border-t border-border/40">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-medium">
                      Yang Anda Dapatkan
                    </span>
                    <ul className="mt-3 space-y-2">
                      {service.includes.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <Check size={14} className="text-accent mt-0.5 flex-shrink-0" />
                          {inc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <motion.a
                    whileTap={{ scale: 0.95 }}
                    href={`https://wa.me/6285189186255?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground text-xs uppercase tracking-[0.25em] font-semibold rounded-full transition-all duration-500 hover:shadow-[0_0_30px_hsl(var(--accent)/0.3)]"
                  >
                    <MessageCircle size={14} />
                    Booking Sekarang
                  </motion.a>
                </div>

              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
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
            <button className="absolute top-6 right-6 text-foreground/60 hover:text-foreground transition-colors">
              <X size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServiceDetail;
