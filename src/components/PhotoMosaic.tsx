import { motion } from "framer-motion";

interface PhotoMosaicProps {
  photos: string[];
  title: string;
  onSelect: (img: string) => void;
  className?: string;
  itemClassName?: string;
}

const ROW_SPAN: Record<number, string> = { 1: "col-span-6", 2: "col-span-3", 3: "col-span-2" };

/** Grid 6 kolom: satu foto besar + dua di samping, sisanya baris isi 3 atau 2 supaya tidak ada celah. */
const getSpans = (count: number): string[] => {
  const spans = count >= 3 && count !== 4 ? ["col-span-4 row-span-2", "col-span-2", "col-span-2"] : [];
  let left = count - spans.length;
  while (left > 0) {
    const perRow = left === 1 ? 1 : left === 2 || left === 4 ? 2 : 3;
    for (let i = 0; i < perRow; i++) spans.push(ROW_SPAN[perRow]);
    left -= perRow;
  }
  return spans;
};

const PhotoMosaic = ({ photos, title, onSelect, className = "", itemClassName = "" }: PhotoMosaicProps) => {
  const spans = getSpans(photos.length);

  return (
    <div className={`grid grid-cols-6 ${className}`}>
      {photos.map((img, i) => (
        <motion.div
          key={img}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => onSelect(img)}
          className={`${spans[i]} overflow-hidden cursor-pointer group ${itemClassName}`}
        >
          <img
            loading="lazy"
            src={img}
            alt={`${title} ${i + 1}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </motion.div>
      ))}
    </div>
  );
};

export default PhotoMosaic;
