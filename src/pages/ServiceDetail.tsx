import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingButton from "@/components/BookingButton";
import PhotoMosaic from "@/components/PhotoMosaic";
import Lightbox from "@/components/Lightbox";
import BundleBanner from "@/components/BundleBanner";
import { bundle } from "@/lib/bundle";
import { getServiceBySlug } from "@/lib/serviceData";
import { usePageTitle } from "@/hooks/usePageTitle";
import NotFound from "./NotFound";

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const service = slug ? getServiceBySlug(slug) : undefined;
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  usePageTitle(service?.title ?? "Halaman tidak ditemukan");

  if (!service) return <NotFound />;

  // Cover sudah tampil di atas, jadi tidak diulang di galeri.
  const photos = service.galleryImages.filter((img) => img !== service.coverImage);
  const waText = encodeURIComponent(
    `Assalamualaikum, saya tertarik untuk booking sesi *${service.title}*.\n\nMohon info lebih lanjut mengenai ketersediaan jadwal dan detail paketnya. Terima kasih 🙏`
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Cover */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        {service.coverImage ? (
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            src={service.coverImage}
            alt={service.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-accent/10" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        {/* Supaya menu tetap terbaca di atas foto yang terang */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background/90 via-background/60 to-transparent" />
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
              <PhotoMosaic
                photos={photos}
                title={service.title}
                onSelect={setLightboxImg}
                className="gap-2 md:gap-3 auto-rows-[160px] md:auto-rows-[260px]"
                itemClassName="rounded-xl"
              />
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

                  <BookingButton href={`https://wa.me/966563897583?text=${waText}`} variant="solid" className="mt-6">
                    Booking sekarang
                  </BookingButton>
                </div>

                {bundle.slugs.includes(service.slug) && <BundleBanner />}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />

      {lightboxImg && (
        <Lightbox photos={photos} current={lightboxImg} title={service.title} onChange={setLightboxImg} onClose={() => setLightboxImg(null)} />
      )}
    </div>
  );
};

export default ServiceDetail;
