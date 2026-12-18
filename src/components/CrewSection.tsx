import { motion } from "framer-motion";
import julianIlham from "@/assets/crew-julian-ilham.webp";
import naufalHuda from "@/assets/crew-naufal-huda.webp";
import alpariziSimamora from "@/assets/crew-alparizi-simamora.webp";
import fadhilah from "@/assets/crew-fadhilah.webp";
import zhaahir from "@/assets/crew-zhaahir.webp";
import saidAldi from "@/assets/crew-said-aldi.webp";

const crew = [
  { name: "Julian Ilham", image: julianIlham },
  { name: "Naufal Huda", image: naufalHuda },
  { name: "Alparizi Simamora", image: alpariziSimamora },
  { name: "Fadhilah", image: fadhilah },
  { name: "Zhaahir", image: zhaahir },
  { name: "Said Aldi", image: saidAldi },
];

const CrewSection = () => {
  return (
    <section id="crew" className="py-16 md:py-24 xl:py-32 bg-background">
      <div className="container mx-auto px-5 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">
            Tim Kami
          </span>
          <h2 className="section-heading mt-3 text-3xl md:text-5xl lg:text-6xl">
            Meet the <span className="section-heading-italic">Crew</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-3 gap-3 md:gap-6 xl:gap-8 max-w-5xl xl:max-w-6xl mx-auto">
          {crew.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileTap={{ scale: 0.98 }}
              className="group text-center"
            >
              <div className="relative overflow-hidden rounded-xl md:rounded-2xl aspect-[3/4] mb-3 md:mb-4">
                <img loading="lazy"
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
              <h4 className="font-sans text-[10px] md:text-sm text-foreground uppercase tracking-[0.15em]">{member.name}</h4>
              
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CrewSection;
