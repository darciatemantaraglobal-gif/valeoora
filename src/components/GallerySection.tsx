import { motion } from "framer-motion";
import { useState } from "react";
import Lightbox from "@/components/Lightbox";
import galleryBg from "@/assets/gallery-bg.webp";

interface GallerySectionProps {
  title: string;
  titleItalic: string;
  subtitle: string;
  /** 4 foto (kolom tinggi semua) atau 6 foto (kolase). */
  photos: string[];
  reverse?: boolean;
  backgroundImage?: string;
}

// HP: foto pertama lebar + 4 kecil. Desktop: tinggi di kiri dan kanan, 4 kecil di tengah.
const COLLAGE = [
  "col-span-2 md:col-span-1 md:row-span-2",
  "",
  "",
  "md:col-start-2 md:row-start-2",
  "md:col-start-3 md:row-start-2",
  "hidden md:block md:col-start-4 md:row-start-1 md:row-span-2",
];

const GallerySection = ({
  title,
  titleItalic,
  subtitle,
  photos,
  reverse = false,
  backgroundImage = galleryBg,
}: GallerySectionProps) => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const tall = photos.length === 4;

  return (
    <>
      <section className="relative py-10 md:py-16 xl:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img loading="lazy" src={backgroundImage} alt="" className="w-full h-full object-cover" />
          {/* Judul tetap terbaca di atas foto latar */}
          <div className="absolute inset-x-0 top-0 h-56 md:h-80 bg-gradient-to-b from-white/90 via-white/80 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-5 md:px-6">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-5 md:mb-8"
          >
            <h2 className="section-heading text-3xl md:text-5xl lg:text-6xl text-black">
              {title} <span className="section-heading-italic">{titleItalic}</span>
            </h2>
            <p className="text-black text-sm mt-2">{subtitle}</p>
          </motion.div>

          {/* Collage grid — no gaps, rectangular block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-lg"
          >
            <div
              className={`grid w-full grid-cols-2 md:grid-cols-4 md:grid-rows-2 md:aspect-video ${
                tall ? "grid-rows-2 aspect-[3/4]" : "grid-rows-[1.2fr_1fr_1fr] aspect-[4/5]"
              }`}
            >
              {photos.map((img, i) => (
                <div key={img} className={`cursor-pointer overflow-hidden ${tall ? "md:row-span-2" : COLLAGE[i]}`} onClick={() => setSelectedImg(img)}>
                  <img
                    loading="lazy"
                    src={img}
                    alt={`${title} ${titleItalic} ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {selectedImg && (
        <Lightbox photos={photos} current={selectedImg} title={`${title} ${titleItalic}`} onChange={setSelectedImg} onClose={() => setSelectedImg(null)} />
      )}
    </>
  );
};

export default GallerySection;
