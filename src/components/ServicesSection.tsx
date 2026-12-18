import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { services } from "@/lib/serviceData";
import ServiceCover from "@/components/ServiceCover";
import BundleBanner from "@/components/BundleBanner";
import { ArrowRight } from "lucide-react";

// Layanan tanpa cover otomatis muncul lagi setelah coverImage-nya diisi di serviceData.
const servicesWithCover = services.filter((s) => s.coverImage);

const ServicesSection = () => {
  return (
    <section id="services" className="py-16 md:py-24 xl:py-32 bg-secondary">
      <div className="container mx-auto px-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
            Layanan Kami
          </span>
          <h2 className="section-heading mt-3 text-3xl md:text-5xl lg:text-6xl">
            Paket <span className="section-heading-italic">Layanan</span>
          </h2>
        </motion.div>

        <BundleBanner className="mb-6 md:mb-8" />

        {/* Mobile: horizontal scroll, Desktop: grid */}
        <div className="hidden md:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 xl:gap-6">
          {servicesWithCover.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link to={`/layanan/${service.slug}`} className="service-card block aspect-[2/3] rounded-xl overflow-hidden group">
                <ServiceCover
                  src={service.coverImage}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="service-card-overlay rounded-xl bg-gradient-to-t from-charcoal from-25% to-transparent to-60%">
                  <h5 className="font-serif text-lg text-foreground mb-2">
                    {service.title}
                  </h5>
                  <p className="text-foreground/80 text-xs px-4 text-center leading-relaxed">
                    {service.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-accent text-xs uppercase tracking-[0.2em]">
                    Lihat detail
                    <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile: 2-column card grid */}
        <div className="md:hidden grid grid-cols-2 gap-3">
          {servicesWithCover.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <Link
                to={`/layanan/${service.slug}`}
                className="block rounded-xl overflow-hidden bg-card border border-border/40 active:border-accent/40 transition-all duration-300 group"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <ServiceCover
                    src={service.coverImage}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-active:scale-105"
                  />
                </div>
                <div className="p-3">
                  <h5 className="font-serif text-xs text-foreground mb-1">
                    {service.title}
                  </h5>
                  <p className="text-muted-foreground text-[10px] leading-snug line-clamp-2">
                    {service.description}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-accent text-[9px] uppercase tracking-[0.15em]">
                    Detail <ArrowRight size={10} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
