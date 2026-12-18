import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingButton from "@/components/BookingButton";
import { usePageTitle } from "@/hooks/usePageTitle";
import { bundle } from "@/lib/bundle";
import { services } from "@/lib/serviceData";
import { MapPin, Camera, Car, Heart, Sparkles } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

interface PriceCardProps {
  icon: React.ReactNode;
  location: string;
  items: { label: string; price: string }[];
  excludes?: string[];
  index: number;
  accent?: boolean;
}

const PriceCard = ({ icon, location, items, excludes, index, accent }: PriceCardProps) => {
  const waText = encodeURIComponent(
    `Assalamualaikum, saya tertarik untuk booking sesi *${location}*.\n\nMohon info lebih lanjut mengenai ketersediaan jadwal dan detail paketnya. Terima kasih 🙏`
  );

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={`group relative rounded-2xl border border-border/60 p-4 md:p-8 flex flex-col transition-all duration-500 hover:border-accent/40 hover:shadow-[0_8px_40px_hsl(var(--accent)/0.1)] ${
        accent ? "bg-accent/5 border-accent/30" : "bg-card"
      }`}
    >
      <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-accent/10 flex items-center justify-center text-accent mb-3 md:mb-5 transition-transform duration-500 group-hover:scale-110">
        {icon}
      </div>
      <h3 className="font-serif text-base md:text-xl text-foreground mb-1">{location}</h3>
      <div className="w-8 h-px bg-accent/40 my-3 md:my-4 transition-all duration-500 group-hover:w-16" />
      <div className="space-y-2 md:space-y-3 flex-1">
        {items.map((item) => (
          <div key={item.label} className="flex items-baseline justify-between gap-2 md:gap-4">
            <span className="text-[11px] md:text-sm text-muted-foreground">{item.label}</span>
            <span className="font-serif text-sm md:text-lg text-foreground whitespace-nowrap">{item.price}</span>
          </div>
        ))}
      </div>
      {excludes && excludes.length > 0 && (
        <div className="mt-4 md:mt-5 pt-3 md:pt-4 border-t border-border/40">
          <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">Exclude</span>
          <ul className="mt-1.5 md:mt-2 space-y-1">
            {excludes.map((ex, i) => (
              <li key={i} className="text-[10px] md:text-[11px] text-muted-foreground/80">• {ex}</li>
            ))}
          </ul>
        </div>
      )}
      <BookingButton href={`https://wa.me/966563897583?text=${waText}`} className="mt-5 md:mt-6">
        Booking sekarang
      </BookingButton>
    </motion.div>
  );
};

// Harga lokasi foto diambil dari serviceData supaya selalu sama dengan halaman layanannya.
const LOCATION_SLUGS = ["pelataran-makkah", "pelataran-madinah", "jabal-khandamah", "jabal-uhud"];
const locationServices = services.filter((s) => LOCATION_SLUGS.includes(s.slug));

const BundleCard = () => {
  const waText = encodeURIComponent(
    `Assalamualaikum, saya tertarik untuk booking *${bundle.title}* (${bundle.locations.join(" + ")}).\n\nMohon info lebih lanjut mengenai ketersediaan jadwal dan detail paketnya. Terima kasih 🙏`
  );

  return (
    <motion.div
      custom={0}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="max-w-4xl xl:max-w-6xl mx-auto mb-4 md:mb-5 xl:mb-6 rounded-2xl border border-accent/40 bg-accent/5 p-5 md:p-8 grid md:grid-cols-2 gap-6 md:gap-12 md:items-center"
    >
      <div>
        <span className="inline-block rounded-full bg-accent text-accent-foreground px-3 py-1 text-xs font-semibold">
          {bundle.saving}
        </span>
        <h2 className="font-serif text-2xl md:text-3xl text-foreground mt-4">{bundle.title}</h2>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          {bundle.locations.map((loc) => (
            <li key={loc} className="flex items-center gap-2">
              <MapPin size={14} className="text-accent shrink-0" />
              {loc}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted-foreground">Belum termasuk taxi ke Khandamah dan peralatan piknik (optional).</p>
      </div>
      <div>
        <div className="space-y-4">
          {bundle.prices.map((item) => (
            <div key={item.label} className="flex items-baseline justify-between gap-4">
              <span className="text-sm text-muted-foreground">{item.label}</span>
              <span className="flex items-baseline gap-3 whitespace-nowrap">
                <s className="text-xs md:text-sm text-muted-foreground">{item.normal}</s>
                <span className="font-serif text-xl md:text-2xl text-foreground">{item.price}</span>
              </span>
            </div>
          ))}
        </div>
        <BookingButton href={`https://wa.me/966563897583?text=${waText}`} variant="solid" className="mt-6">
          Booking bundling
        </BookingButton>
      </div>
    </motion.div>
  );
};

const Pricelist = () => {
  usePageTitle("Pricelist");
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 pb-10 md:pt-40 md:pb-20 xl:pt-48 xl:pb-24">
        <div className="container mx-auto px-5 md:px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[9px] md:text-[10px] uppercase tracking-[0.35em] text-accent font-medium mb-3 md:mb-4"
          >
            Paket Layanan
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-3xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground mb-3 md:mb-4"
          >
            Price <span className="italic text-accent">List</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-sm md:text-base max-w-lg mx-auto"
          >
            Layanan fotografi & videografi profesional di Makkah, Madinah, dan Al Ula.
          </motion.p>
        </div>
      </section>

      <section className="pb-16 md:pb-24 xl:pb-32">
        <div className="container mx-auto px-5 md:px-6">
          <BundleCard />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5 xl:gap-6 mb-10 md:mb-16 max-w-4xl xl:max-w-6xl mx-auto">
            {locationServices.map((s, i) => (
              <PriceCard key={s.slug} index={i} icon={<MapPin size={16} />} location={s.title} items={s.prices} excludes={s.excludes} />
            ))}
            <PriceCard index={4} icon={<Camera size={16} />} location="Dokumentasi Tour Al Ula" items={[{ label: "Private / Group", price: "1,000 SAR" }]} accent />
            <PriceCard index={5} icon={<Sparkles size={16} />} location="Dokumentasi Umroh" items={[{ label: "Private", price: "375 SAR" }, { label: "Group", price: "400 SAR" }]} />
            <PriceCard index={6} icon={<Camera size={16} />} location="Dokumentasi Berkuda" items={[{ label: "Private", price: "475 SAR" }, { label: "Group", price: "600 SAR" }]} />
            <PriceCard index={7} icon={<Heart size={16} />} location="Akad Nikah" items={[{ label: "Full coverage", price: "1,000 SAR" }]} accent />
            <PriceCard index={8} icon={<Car size={16} />} location="City Tour Makkah / Madinah" items={[{ label: "Full trip", price: "300 SAR" }]} />
            <PriceCard index={9} icon={<Car size={16} />} location="City Tour Taif" items={[{ label: "Full trip", price: "400 SAR" }]} />
          </div>

          {/* What you get */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl xl:max-w-3xl mx-auto p-5 md:p-8 xl:p-10 rounded-2xl bg-card border border-accent/20"
          >
            <h3 className="font-serif text-lg md:text-xl text-foreground mb-3 md:mb-4">Yang Anda Dapatkan</h3>
            <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-muted-foreground">
              <li className="flex items-start gap-2"><span className="text-accent">✓</span> Semua file mentahan (foto & video)</li>
              <li className="flex items-start gap-2"><span className="text-accent">✓</span> 50 foto edit (bisa pilih sendiri)</li>
              <li className="flex items-start gap-2"><span className="text-accent">✓</span> 1 video cinematic (30 detik - 1 menit)</li>
              <li className="flex items-start gap-2"><span className="text-accent">✓</span> Revisi maks. 2x minor (ganti lagu, potong klip, urutan klip)</li>
              <li className="flex items-start gap-2"><span className="text-accent">✓</span> Hemat 100 SAR untuk paket bundling 3 lokasi</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-2xl md:text-4xl text-foreground mb-3">
              Siap untuk <span className="italic text-accent">booking</span>?
            </h2>
            <p className="text-muted-foreground text-sm mb-8 max-w-sm mx-auto">
              Hubungi kami via WhatsApp untuk reservasi dan informasi lebih lanjut.
            </p>
            <BookingButton href="https://wa.me/966563897583" variant="solid" className="inline-flex w-auto gap-4">
              Booking via WhatsApp
            </BookingButton>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricelist;
