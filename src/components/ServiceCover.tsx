import { Mountain } from "lucide-react";

interface ServiceCoverProps {
  src?: string;
  alt: string;
  className?: string;
}

/** Foto cover layanan, dengan tampilan pengganti kalau fotonya belum ada. */
const ServiceCover = ({ src, alt, className }: ServiceCoverProps) =>
  src ? (
    <img loading="lazy" src={src} alt={alt} className={className} />
  ) : (
    <div className="w-full h-full flex items-center justify-center bg-accent/10">
      <Mountain className="w-10 h-10 text-accent" strokeWidth={1.25} aria-hidden="true" />
    </div>
  );

export default ServiceCover;
