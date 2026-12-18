import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import galleryBgUmroh from "@/assets/gallery-bg-umroh.webp";
import galleryBgBerkuda from "@/assets/gallery-bg-berkuda.webp";
import galleryBgPelataran from "@/assets/gallery-bg-pelataran.webp";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import GallerySection from "@/components/GallerySection";
import ServicesSection from "@/components/ServicesSection";
import FAQSection from "@/components/FAQSection";
import CrewSection from "@/components/CrewSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { usePageTitle } from "@/hooks/usePageTitle";
import { homeGalleries } from "@/lib/serviceData";

const Index = () => {
  usePageTitle();
  const location = useLocation();

  useEffect(() => {
    const scrollTo = location.state?.scrollTo;
    if (scrollTo) {
      const el = document.getElementById(scrollTo);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
      }
      // Clear state so refresh won't re-scroll
      window.history.replaceState({}, '');
    }
  }, [location.state]);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />

      {/* Portfolio Preview */}
      <GallerySection
        title="Jabal"
        titleItalic="Khandamah"
        subtitle="Pemotretan outdoor di spot ikonik dengan pemandangan eksotis"
        photos={homeGalleries.khandamah}
        backgroundImage={galleryBgUmroh}
      />

      <GallerySection
        title="Foto"
        titleItalic="Pelataran"
        subtitle="Sesi foto eksklusif di pelataran Masjidil Haram & Nabawi"
        photos={homeGalleries.pelataran}
        backgroundImage={galleryBgPelataran}
        reverse
      />

      <GallerySection
        title="Dokumentasi"
        titleItalic="Berkuda"
        subtitle="Petualangan eksotis di padang pasir Arab Saudi"
        photos={homeGalleries.berkuda}
        backgroundImage={galleryBgBerkuda}
      />

      <ServicesSection />
      
      <FAQSection />
      <CrewSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
