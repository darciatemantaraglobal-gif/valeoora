import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ibu Fatimah",
    role: "Jamaah Umroh Jakarta",
    text: "Alhamdulillah, hasil fotonya sangat memuaskan. Tim Valeoora sangat profesional dan paham spot-spot terbaik di Masjidil Haram. Sangat direkomendasikan!",
    rating: 5,
  },
  {
    name: "Keluarga Bpk. Ahmad",
    role: "Travel Umroh Surabaya",
    text: "Dokumentasi umroh keluarga kami jadi kenangan yang luar biasa. Videonya cinematic banget dan prosesnya cepat. Terima kasih Valeoora!",
    rating: 5,
  },
  {
    name: "Rina & Dimas",
    role: "Wedding Session",
    text: "Akad nikah kami di Madinah didokumentasikan dengan sangat indah. Tim sangat menghormati privasi dan adab selama prosesi.",
    rating: 5,
  },
];

const TestimoniSection = () => {
  return (
    <section id="testimoni" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
            Testimoni
          </span>
          <h2 className="section-heading mt-3">
            Kata <span className="section-heading-italic">Mereka</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="p-6 md:p-8 rounded-2xl bg-card border border-border/50 hover:border-accent/30 transition-all duration-500"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="fill-accent text-accent" />
                ))}
              </div>

              <p className="text-foreground/80 text-sm leading-relaxed mb-6 italic">
                "{t.text}"
              </p>

              <div>
                <p className="font-serif text-foreground text-base">{t.name}</p>
                <p className="text-muted-foreground text-xs">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimoniSection;
