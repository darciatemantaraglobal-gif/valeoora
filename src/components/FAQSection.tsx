import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Apa saja yang didapat dari sesi pemotretan?",
    a: "Klien akan menerima semua file mentahan (foto & video), 50 foto edit (bisa pilih sendiri), dan 1 video cinematic (30 detik - 1 menit).",
  },
  {
    q: "Apakah bisa revisi hasil edit?",
    a: "Ya, revisi video/edit diperbolehkan maksimal 2x minor revision (ganti lagu, potong klip, urutan klip).",
  },
  {
    q: "Bagaimana tentang kepercayaan & etika profesional?",
    a: "Valeoora Art berkomitmen menjalankan setiap sesi dengan standar etika yang tinggi serta penghormatan penuh terhadap privasi jamaah. Seluruh dokumentasi bersifat eksklusif dan tidak dipublikasikan tanpa persetujuan klien.",
  },
  {
    q: "Berapa lama proses pengerjaan?",
    a: "Foto edit dikirim dalam 3-5 hari kerja. Video cinematic dikirim dalam 7-14 hari kerja setelah sesi pemotretan.",
  },
  {
    q: "Apakah bisa booking untuk grup travel umroh?",
    a: "Tentu! Kami melayani jamaah pribadi maupun grup travel umroh. Hubungi kami via WhatsApp untuk penawaran khusus grup.",
  },
  {
    q: "Apakah ada diskon?",
    a: "Ya! Hemat 100 SAR untuk paket bundling 3 lokasi: Pelataran Makkah, Pelataran Madinah, dan Jabal Khandamah. Hubungi kami untuk informasi lebih lanjut.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 md:py-24 xl:py-32 bg-secondary">
      <div className="container mx-auto px-5 md:px-6 max-w-3xl xl:max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
            FAQ
          </span>
          <h2 className="section-heading mt-3 text-3xl md:text-5xl lg:text-6xl">
            Pertanyaan <span className="section-heading-italic">Umum</span>
          </h2>
        </motion.div>

        <div className="space-y-2 md:space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className={`rounded-xl border overflow-hidden bg-card transition-all duration-300 ${
                openIndex === i ? "border-accent/40 shadow-[0_0_20px_hsl(var(--accent)/0.08)]" : "border-border/50"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-4 md:p-5 text-left active:bg-secondary/50 transition-colors"
              >
                <span className="font-sans text-xs md:text-sm text-foreground font-medium pr-4 leading-snug">{faq.q}</span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={18} className="shrink-0 text-accent" />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-4 md:px-5 pb-4 md:pb-5 text-xs md:text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
