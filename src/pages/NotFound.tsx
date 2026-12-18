import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";

const NotFound = () => {
  usePageTitle("Halaman tidak ditemukan");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-5 py-32 text-center">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-accent font-medium">404</span>
          <h1 className="section-heading text-foreground mt-3 text-3xl md:text-5xl lg:text-6xl">
            Halaman tidak <span className="section-heading-italic">ditemukan</span>
          </h1>
          <p className="text-muted-foreground text-sm mt-4 mb-8 max-w-sm mx-auto leading-relaxed">
            Link yang Anda buka salah atau halamannya sudah dipindah.
          </p>
          <Link
            to="/"
            className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-[13px] font-semibold text-accent-foreground transition-shadow duration-300 hover:shadow-[0_8px_30px_hsl(var(--accent)/0.35)]"
          >
            Kembali ke homepage
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
