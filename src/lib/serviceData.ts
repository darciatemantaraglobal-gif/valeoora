import serviceFashion from "@/assets/service-fashion.jpg";
import serviceCouple from "@/assets/service-couple.jpg";
import servicePortrait from "@/assets/service-portrait.jpg";
import serviceGraduation from "@/assets/service-graduation.jpg";
import serviceCityTour from "@/assets/city-tour-cover.png";
import alUlaCover from "@/assets/al-ula-cover.jpg";
import { fashion1, fashion2, fashion3, fashion4, portrait1, portrait2, portrait3, couple1, couple3, graduation1, travel1 } from "@/lib/images";
import hero2 from "@/assets/hero-2.jpg";
import nabawi6 from "@/assets/nabawi-6.jpg";
import nabawi1 from "@/assets/nabawi-1.jpg";
import nabawi4 from "@/assets/nabawi-4.jpg";
import makkah1 from "@/assets/makkah-1.jpg";
import makkah3 from "@/assets/makkah-3.jpg";
import umroh6 from "@/assets/umroh-6.jpg";
import umroh2 from "@/assets/umroh-2.jpg";
import umroh3 from "@/assets/umroh-3.jpg";
import umroh4 from "@/assets/umroh-4.jpg";
import umroh5 from "@/assets/umroh-5.jpg";
import couple2 from "@/assets/couple-2.jpg";
import alUla1 from "@/assets/al-ula-1.jpg";
import alUla2 from "@/assets/al-ula-2.jpg";
import alUla4 from "@/assets/al-ula-4.jpg";
import alUla6 from "@/assets/al-ula-6.jpg";
import alUla8 from "@/assets/al-ula-8.jpg";
import alUla9 from "@/assets/al-ula-9.jpg";
import serviceUmroh from "@/assets/service-umroh.jpg";
import serviceKhandama from "@/assets/service-khandama.jpg";
import pelataran6 from "@/assets/pelataran-6.jpg";
import pelataran1b from "@/assets/pelataran-1b.jpg";
import pelataran5c from "@/assets/pelataran-5c.jpeg";
import pelataran5d from "@/assets/pelataran-5d.jpg";
import pelataran6b from "@/assets/pelataran-6b.jpg";
import pelataran7c from "@/assets/pelataran-7c.jpg";
import khandama1 from "@/assets/khandama-1.jpg";
import khandama2 from "@/assets/khandama-2.jpg";
import khandama4 from "@/assets/khandama-4.jpg";
import khandama5 from "@/assets/khandama-5.jpg";
import khandama6 from "@/assets/khandama-6.jpg";
import wedding1 from "@/assets/wedding-1.jpg";
import wedding2 from "@/assets/wedding-2.jpg";
import wedding4 from "@/assets/wedding-4.jpg";
import wedding5 from "@/assets/wedding-5.jpg";
import wedding6 from "@/assets/wedding-6.jpg";
import kuda5 from "@/assets/kuda-5.jpg";
import kuda1 from "@/assets/kuda-1.jpg";
import akad1 from "@/assets/akad-1.jpg";
import akad2 from "@/assets/akad-2.jpg";
import kuda3 from "@/assets/kuda-3.jpg";
import kuda4 from "@/assets/kuda-4.jpg";
import kuda6 from "@/assets/kuda-6.jpg";
import kuda7 from "@/assets/kuda-7.jpg";

export interface ServicePrice {
  label: string;
  price: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  coverImage: string;
  galleryImages: string[];
  prices: ServicePrice[];
  excludes?: string[];
  includes: string[];
}

export const services: ServiceData[] = [
  {
    slug: "pelataran-makkah-nabawi",
    title: "Pelataran Makkah / Nabawi",
    description: "Sesi foto eksklusif di pelataran Masjidil Haram & Masjid Nabawi.",
    longDescription:
      "Abadikan momen spiritual Anda di pelataran Masjidil Haram dan Masjid Nabawi dengan sesi foto profesional. Kami memahami waktu terbaik dan spot terindah untuk menghasilkan foto yang bermakna, dengan tetap menjaga adab dan privasi.",
    coverImage: pelataran6,
    galleryImages: [pelataran1b, pelataran5c, pelataran5d, pelataran6b, pelataran7c],
    prices: [
      { label: "Single", price: "465 SAR" },
      { label: "Couple", price: "515 SAR" },
      { label: "Tambahan orang", price: "+50 SAR/orang" },
    ],
    excludes: ["Peralatan piknik (karpet, teh, cangkir) +100 SAR optional"],
    includes: [
      "Semua file mentahan (foto & video)",
      "50 foto edit (bisa pilih sendiri)",
      "1 video cinematic (30 detik - 1 menit)",
      "Revisi maks. 2x minor",
    ],
  },
  {
    slug: "jabal-kuday-khandamah-uhud",
    title: "Jabal Kuday / Khandamah / Uhud",
    description: "Pemotretan outdoor di spot ikonik dengan pemandangan eksotis.",
    longDescription:
      "Nikmati sesi pemotretan outdoor di lokasi-lokasi ikonik seperti Jabal Kuday, Khandamah, dan Jabal Uhud. Pemandangan eksotis gunung dan padang pasir menjadi latar sempurna untuk foto yang dramatis dan berkesan.",
    coverImage: serviceKhandama,
    galleryImages: [khandama6, khandama2, khandama4, khandama5, khandama1],
    prices: [
      { label: "Single", price: "515 SAR" },
      { label: "Couple", price: "565 SAR" },
      { label: "Tambahan orang", price: "+50 SAR/orang" },
    ],
    excludes: [
      "Peralatan piknik (karpet, teh, cangkir) +100 SAR optional",
      "Taxi ke Kuday / Khandamah / Uhud",
    ],
    includes: [
      "Semua file mentahan (foto & video)",
      "50 foto edit (bisa pilih sendiri)",
      "1 video cinematic (30 detik - 1 menit)",
      "Revisi maks. 2x minor",
    ],
  },
  {
    slug: "dokumentasi-tour-al-ula",
    title: "Dokumentasi Tour Al Ula",
    description: "Abadikan petualangan Anda di situs warisan dunia Al Ula.",
    longDescription:
      "Al Ula adalah destinasi eksotis dengan situs warisan dunia yang menakjubkan. Tim kami akan mendokumentasikan setiap momen petualangan Anda dengan foto dan video sinematik berkualitas tinggi.",
    coverImage: alUlaCover,
    galleryImages: [alUla1, alUla2, alUla4, alUla6, alUla8],
    prices: [{ label: "Private / Group", price: "1,000 SAR" }],
    includes: [
      "Semua file mentahan (foto & video)",
      "50 foto edit (bisa pilih sendiri)",
      "1 video cinematic (30 detik - 1 menit)",
      "Revisi maks. 2x minor",
    ],
  },
  {
    slug: "dokumentasi-umroh",
    title: "Dokumentasi Umroh",
    description: "Abadikan ibadah umroh Anda dengan foto & video profesional yang penuh makna.",
    longDescription:
      "Momen ibadah umroh adalah kenangan seumur hidup. Kami hadir untuk mengabadikan setiap prosesi dengan penuh kehati-hatian, menjaga adab dan privasi, sambil menghasilkan dokumentasi yang indah dan bermakna.",
    coverImage: serviceUmroh,
    galleryImages: [umroh4, umroh2, umroh3, umroh6, umroh5],
    prices: [
      { label: "Private", price: "375 SAR" },
      { label: "Group", price: "400 SAR" },
    ],
    includes: [
      "Semua file mentahan (foto & video)",
      "50 foto edit (bisa pilih sendiri)",
      "1 video cinematic (30 detik - 1 menit)",
      "Revisi maks. 2x minor",
    ],
  },
  {
    slug: "wedding-akad-nikah",
    title: "Wedding & Akad Nikah",
    description: "Dokumentasi momen sakral akad nikah di Tanah Suci dengan sentuhan sinematik.",
    longDescription:
      "Momen akad nikah di Tanah Suci adalah peristiwa yang sangat istimewa. Tim kami berpengalaman mendokumentasikan prosesi sakral ini dengan sentuhan sinematik, menghasilkan foto dan video yang akan menjadi kenangan abadi.",
    coverImage: serviceCouple,
    galleryImages: [akad1, akad2, wedding1, wedding5, wedding6],
    prices: [{ label: "Full coverage", price: "1,000 SAR" }],
    includes: [
      "Semua file mentahan (foto & video)",
      "50 foto edit (bisa pilih sendiri)",
      "1 video cinematic (30 detik - 1 menit)",
      "Revisi maks. 2x minor",
    ],
  },
  {
    slug: "dokumentasi-berkuda",
    title: "Dokumentasi Berkuda",
    description: "Sesi foto berkuda di padang pasir dengan latar belakang eksotis.",
    longDescription:
      "Rasakan pengalaman unik berfoto sambil berkuda di padang pasir Arab Saudi. Dengan latar belakang gurun yang eksotis, kami menciptakan foto-foto dramatis dan memukau yang tak akan terlupakan.",
    coverImage: kuda5,
    galleryImages: [kuda7, kuda3, kuda4, kuda6, kuda1],
    prices: [
      { label: "Private", price: "475 SAR" },
      { label: "Group", price: "600 SAR" },
    ],
    includes: [
      "Semua file mentahan (foto & video)",
      "50 foto edit (bisa pilih sendiri)",
      "1 video cinematic (30 detik - 1 menit)",
      "Revisi maks. 2x minor",
    ],
  },
  {
    slug: "city-tour-travel",
    title: "City Tour & Travel",
    description: "Dokumentasi perjalanan city tour Makkah, Madinah, Taif, dan Al Ula.",
    longDescription:
      "Dokumentasikan perjalanan city tour Anda di kota-kota suci dan destinasi wisata Arab Saudi. Dari Makkah, Madinah, hingga Taif — setiap momen perjalanan akan diabadikan dengan indah.",
    coverImage: serviceCityTour,
    galleryImages: [],
    prices: [
      { label: "CT Makkah / Madinah", price: "300 SAR" },
      { label: "CT Taif", price: "400 SAR" },
    ],
    includes: [
      "Semua file mentahan (foto & video)",
      "50 foto edit (bisa pilih sendiri)",
      "1 video cinematic (30 detik - 1 menit)",
      "Revisi maks. 2x minor",
    ],
  },
];

export const getServiceBySlug = (slug: string): ServiceData | undefined =>
  services.find((s) => s.slug === slug);
