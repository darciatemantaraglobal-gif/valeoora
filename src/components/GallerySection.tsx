import { motion } from "framer-motion";
import { useState } from "react";
import galleryBg from "@/assets/gallery-bg.jpeg";

interface GallerySectionProps {
  title: string;
  titleItalic: string;
  subtitle: string;
  images: string[];
  heroImage: string;
  reverse?: boolean;
  backgroundImage?: string;
}

const GallerySection = ({
  title,
  titleItalic,
  subtitle,
  images,
  heroImage,
  reverse = false,
  backgroundImage = galleryBg,
}: GallerySectionProps) => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const allImages = [heroImage, ...images];

  return (
    <>
      <section className="relative py-10 md:py-16 xl:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={backgroundImage} alt="" className="w-full h-full object-cover" />
          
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
            {/*
              Layout: 3 columns — left tall | center 2x2 | right tall
              On mobile: 2 columns — top hero spans full, then 2-col grid
            */}

            {/* Desktop */}
            <div className="hidden md:grid grid-cols-[1fr_1fr_1fr_1fr] grid-rows-2 w-full" style={{ aspectRatio: "16/9" }}>
              {/* Left tall — spans 2 rows */}
              <div
                className="row-span-2 cursor-pointer overflow-hidden"
                onClick={() => setSelectedImg(allImages[0])}
              >
                <img src={allImages[0]} alt={`${title} 1`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              {/* Center top-left */}
              <div className="cursor-pointer overflow-hidden" onClick={() => setSelectedImg(allImages[1])}>
                <img src={allImages[1]} alt={`${title} 2`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              {/* Center top-right */}
              <div className="cursor-pointer overflow-hidden" onClick={() => setSelectedImg(allImages[2] || allImages[0])}>
                <img src={allImages[2] || allImages[0]} alt={`${title} 3`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              {/* Right tall — spans 2 rows */}
              <div
                className="row-span-2 cursor-pointer overflow-hidden"
                onClick={() => setSelectedImg(allImages[Math.min(allImages.length - 1, 5)])}
              >
                <img src={allImages[Math.min(allImages.length - 1, 5)]} alt={`${title} right`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              {/* Center bottom-left */}
              <div className="cursor-pointer overflow-hidden" onClick={() => setSelectedImg(allImages[3] || allImages[1])}>
                <img src={allImages[3] || allImages[1]} alt={`${title} 4`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              {/* Center bottom-right */}
              <div className="cursor-pointer overflow-hidden" onClick={() => setSelectedImg(allImages[4] || allImages[2] || allImages[0])}>
                <img src={allImages[4] || allImages[2] || allImages[0]} alt={`${title} 5`} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            </div>

            {/* Mobile: compact block grid */}
            <div className="md:hidden grid grid-cols-2 grid-rows-[1.2fr_1fr_1fr] w-full" style={{ aspectRatio: "4/5" }}>
              {/* Top — spans 2 cols */}
              <div
                className="col-span-2 cursor-pointer overflow-hidden"
                onClick={() => setSelectedImg(heroImage)}
              >
                <img src={heroImage} alt={title} className="w-full h-full object-cover" />
              </div>
              {/* Middle row */}
              <div className="cursor-pointer overflow-hidden" onClick={() => setSelectedImg(images[0])}>
                <img src={images[0]} alt={`${title} 1`} className="w-full h-full object-cover" />
              </div>
              <div className="cursor-pointer overflow-hidden" onClick={() => setSelectedImg(images[1] || images[0])}>
                <img src={images[1] || images[0]} alt={`${title} 2`} className="w-full h-full object-cover" />
              </div>
              {/* Bottom row */}
              <div className="cursor-pointer overflow-hidden" onClick={() => setSelectedImg(images[2] || images[0])}>
                <img src={images[2] || images[0]} alt={`${title} 3`} className="w-full h-full object-cover" />
              </div>
              <div className="cursor-pointer overflow-hidden" onClick={() => setSelectedImg(images[3] || heroImage)}>
                <img src={images[3] || heroImage} alt={`${title} 4`} className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImg && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedImg(null)}
        >
          <motion.img
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            src={selectedImg}
            alt="Preview"
            className="max-w-full max-h-[85vh] object-contain rounded-lg"
          />
          <span className="absolute top-6 right-6 text-foreground/60 text-xs uppercase tracking-widest">
            Tap untuk tutup
          </span>
        </motion.div>
      )}
    </>
  );
};

export default GallerySection;
