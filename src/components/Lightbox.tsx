import { useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface LightboxProps {
  photos: string[];
  current: string;
  title: string;
  onChange: (img: string) => void;
  onClose: () => void;
}

const SWIPE_DISTANCE = 60;
const buttonClass =
  "flex h-11 w-11 items-center justify-center rounded-full bg-background/70 text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

/** Foto ukuran besar: geser di HP, panah di desktop, Esc atau klik latar untuk tutup. */
const Lightbox = ({ photos, current, title, onChange, onClose }: LightboxProps) => {
  const ref = useRef<HTMLDialogElement>(null);
  const index = photos.indexOf(current);
  const many = photos.length > 1;

  const go = useCallback(
    (step: number) => onChange(photos[(index + step + photos.length) % photos.length]),
    [index, onChange, photos],
  );

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      dialog?.close();
    };
  }, []);

  // Siapkan foto sebelah supaya tidak menunggu saat digeser.
  useEffect(() => {
    for (const step of [1, -1]) new Image().src = photos[(index + step + photos.length) % photos.length];
  }, [index, photos]);

  return (
    <dialog
      ref={ref}
      aria-label={`Foto ${title}`}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={(e) => {
        if (!many) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden bg-background/95 p-0 text-foreground backdrop-blur-xl"
    >
      <div className="flex h-full w-full items-center justify-center p-4" onClick={onClose}>
        <motion.img
          key={current}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          drag={many ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.6}
          onDragEnd={(_, info) => {
            if (info.offset.x <= -SWIPE_DISTANCE) go(1);
            else if (info.offset.x >= SWIPE_DISTANCE) go(-1);
          }}
          onClick={(e) => e.stopPropagation()}
          src={current}
          alt={`${title} ${index + 1}`}
          draggable={false}
          className="max-h-[85vh] max-w-full select-none rounded-lg object-contain"
        />
      </div>

      <button type="button" onClick={onClose} aria-label="Tutup" className={`absolute right-4 top-4 ${buttonClass}`}>
        <X size={22} />
      </button>
      {many && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Foto sebelumnya" className={`absolute left-3 top-1/2 -translate-y-1/2 md:left-6 ${buttonClass}`}>
            <ChevronLeft size={24} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Foto berikutnya" className={`absolute right-3 top-1/2 -translate-y-1/2 md:right-6 ${buttonClass}`}>
            <ChevronRight size={24} />
          </button>
          <p aria-live="polite" className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-background/70 px-3 py-1 text-xs tabular-nums">
            {index + 1} / {photos.length}
          </p>
        </>
      )}
    </dialog>
  );
};

export default Lightbox;
