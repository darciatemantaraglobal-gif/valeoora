// Foto baru
import alUla1 from "@/assets/foto/al-ula-1.webp";
import alUla2 from "@/assets/foto/al-ula-2.webp";
import alUla3 from "@/assets/foto/al-ula-3.webp";
import alUla6 from "@/assets/foto/al-ula-6.webp";
import alUla8 from "@/assets/foto/al-ula-8.webp";
import alUla9 from "@/assets/foto/al-ula-9.webp";
import berkuda1 from "@/assets/foto/berkuda-1.webp";
import berkuda2 from "@/assets/foto/berkuda-2.webp";
import berkuda3 from "@/assets/foto/berkuda-3.webp";
import berkuda4 from "@/assets/foto/berkuda-4.webp";
import berkuda6 from "@/assets/foto/berkuda-6.webp";
import berkuda7 from "@/assets/foto/berkuda-7.webp";
import cityTour from "@/assets/foto/city-tour.webp";
import khandamahBaru from "@/assets/foto/khandama.webp";
import makkah1 from "@/assets/foto/pelataran-makkah-1.webp";
import makkah2 from "@/assets/foto/pelataran-makkah-2.webp";
import makkah3 from "@/assets/foto/pelataran-makkah-3.webp";
import makkah4 from "@/assets/foto/pelataran-makkah-4.webp";
import makkah5 from "@/assets/foto/pelataran-makkah-5.webp";
import makkah7 from "@/assets/foto/pelataran-makkah-7.webp";
import makkah9 from "@/assets/foto/pelataran-makkah-9.webp";
import umrah1 from "@/assets/foto/umrah-1.webp";
import umrah2 from "@/assets/foto/umrah-2.webp";
import umrah3 from "@/assets/foto/umrah-3.webp";
import umrah4 from "@/assets/foto/umrah-4.webp";
import wedding1 from "@/assets/foto/wedding-1.webp";
import wedding3 from "@/assets/foto/wedding-3.webp";
import wedding4 from "@/assets/foto/wedding-4.webp";
import khandamahPasangan from "@/assets/foto/wedding-5.webp";
import khandamahMalam from "@/assets/foto/wedding-6.webp";

// Foto lama
import akad1 from "@/assets/akad-1.webp";
import alUlaLama2 from "@/assets/al-ula-2.webp";
import alUlaLama6 from "@/assets/al-ula-6.webp";
import khandamahMenara from "@/assets/gallery-bg-umroh.webp";
import khandama2 from "@/assets/khandama-2.webp";
import khandama4 from "@/assets/khandama-4.webp";
import khandama6 from "@/assets/khandama-6.webp";
import kuda3 from "@/assets/kuda-3.webp";
import kuda5 from "@/assets/kuda-5.webp";
import kuda7 from "@/assets/kuda-7.webp";
import nabawi4 from "@/assets/nabawi-4.webp";
import nabawi6 from "@/assets/nabawi-6.webp";
import pelataran1b from "@/assets/pelataran-1b.webp";
import pelataran5c from "@/assets/pelataran-5c.webp";
import pelataran6 from "@/assets/pelataran-6.webp";
import pelataran7c from "@/assets/pelataran-7c.webp";
import nabawiPria from "@/assets/service-fashion.webp";
import serviceKhandama from "@/assets/service-khandama.webp";

export interface ServicePrice {
  label: string;
  price: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  /** Kosongkan kalau belum ada foto lokasinya. */
  coverImage?: string;
  galleryImages: string[];
  prices: ServicePrice[];
  excludes?: string[];
  includes: string[];
}

export const services: ServiceData[] = [
  {
    slug: "pelataran-makkah",
    title: "Pelataran Makkah",
    description: "Sesi foto eksklusif di pelataran Masjidil Haram.",
    longDescription:
      "Abadikan momen spiritual Anda di pelataran Masjidil Haram dengan sesi foto profesional. Kami memahami waktu terbaik dan spot terindah untuk menghasilkan foto yang bermakna, dengan tetap menjaga adab dan privasi.",
    coverImage: makkah3,
    galleryImages: [makkah3, makkah2, makkah5, makkah1, makkah4, makkah7, makkah9, pelataran1b, pelataran5c],
    prices: [
      { label: "Single", price: "395 SAR" },
      { label: "Couple", price: "445 SAR" },
      { label: "Tambahan orang", price: "+50 SAR/orang" },
    ],
    excludes: [
      "Peralatan piknik (karpet, teh, cangkir) +100 SAR optional",
    ],
    includes: [
      "Semua file mentahan (foto & video)",
      "50 foto edit (bisa pilih sendiri)",
      "1 video cinematic (30 detik - 1 menit)",
      "Revisi maks. 2x minor",
    ],
  },
  {
    slug: "pelataran-madinah",
    title: "Pelataran Madinah",
    description: "Sesi foto eksklusif di pelataran Masjid Nabawi.",
    longDescription:
      "Abadikan momen spiritual Anda di pelataran Masjid Nabawi dengan sesi foto profesional. Kami memahami waktu terbaik dan spot terindah untuk menghasilkan foto yang bermakna, dengan tetap menjaga adab dan privasi.",
    coverImage: pelataran6,
    galleryImages: [pelataran7c, pelataran6, nabawiPria, nabawi4, nabawi6],
    prices: [
      { label: "Single", price: "395 SAR" },
      { label: "Couple", price: "445 SAR" },
      { label: "Tambahan orang", price: "+50 SAR/orang" },
    ],
    excludes: [
      "Peralatan piknik (karpet, teh, cangkir) +100 SAR optional",
    ],
    includes: [
      "Semua file mentahan (foto & video)",
      "50 foto edit (bisa pilih sendiri)",
      "1 video cinematic (30 detik - 1 menit)",
      "Revisi maks. 2x minor",
    ],
  },
  {
    slug: "jabal-khandamah",
    title: "Jabal Khandamah (Makkah)",
    description: "Pemotretan outdoor dengan pemandangan kota Makkah dari ketinggian.",
    longDescription:
      "Nikmati sesi pemotretan outdoor di Jabal Khandamah, Makkah. Pemandangan kota Makkah dari ketinggian menjadi latar sempurna untuk foto yang dramatis dan berkesan.",
    coverImage: serviceKhandama,
    galleryImages: [khandamahBaru, khandama2, khandamahMalam, khandama6, khandamahPasangan, khandama4, khandamahMenara],
    prices: [
      { label: "Single", price: "425 SAR" },
      { label: "Couple", price: "475 SAR" },
      { label: "Tambahan orang", price: "+50 SAR/orang" },
    ],
    excludes: [
      "Peralatan piknik (karpet, teh, cangkir) +100 SAR optional",
      "Taxi ke Khandamah",
    ],
    includes: [
      "Semua file mentahan (foto & video)",
      "50 foto edit (bisa pilih sendiri)",
      "1 video cinematic (30 detik - 1 menit)",
      "Revisi maks. 2x minor",
    ],
  },
  {
    slug: "jabal-uhud",
    title: "Jabal Uhud (Madinah)",
    description: "Pemotretan outdoor di kawasan Jabal Uhud, Madinah.",
    longDescription:
      "Nikmati sesi pemotretan outdoor di Jabal Uhud, Madinah. Pemandangan gunung yang bersejarah menjadi latar sempurna untuk foto yang dramatis dan berkesan.",
    galleryImages: [],
    prices: [
      { label: "Single", price: "425 SAR" },
      { label: "Couple", price: "475 SAR" },
      { label: "Tambahan orang", price: "+50 SAR/orang" },
    ],
    excludes: [
      "Peralatan piknik (karpet, teh, cangkir) +100 SAR optional",
      "Taxi ke Uhud",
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
    coverImage: alUla6,
    galleryImages: [alUla6, alUla8, alUla3, alUla2, alUla1, alUla9, alUlaLama2, alUlaLama6],
    prices: [{ label: "Private / Group", price: "1,000 SAR" }],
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
    coverImage: berkuda4,
    galleryImages: [berkuda4, berkuda1, berkuda3, berkuda6, berkuda2, berkuda7, kuda3, kuda7, kuda5],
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
    slug: "wedding-akad-nikah",
    title: "Wedding & Akad Nikah",
    description: "Dokumentasi momen sakral akad nikah di Tanah Suci dengan sentuhan sinematik.",
    longDescription:
      "Momen akad nikah di Tanah Suci adalah peristiwa yang sangat istimewa. Tim kami berpengalaman mendokumentasikan prosesi sakral ini dengan sentuhan sinematik, menghasilkan foto dan video yang akan menjadi kenangan abadi.",
    coverImage: wedding3,
    galleryImages: [wedding3, wedding1, wedding4, akad1],
    prices: [{ label: "Full coverage", price: "1,000 SAR" }],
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
    coverImage: umrah2,
    galleryImages: [umrah2, umrah3, umrah1, umrah4],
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
    slug: "city-tour-travel",
    title: "City Tour & Travel",
    description: "Dokumentasi perjalanan city tour Makkah, Madinah, Taif, dan Al Ula.",
    longDescription:
      "Dokumentasikan perjalanan city tour Anda di kota-kota suci dan destinasi wisata Arab Saudi. Dari Makkah, Madinah, hingga Taif — setiap momen perjalanan akan diabadikan dengan indah.",
    coverImage: cityTour,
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

/** Foto kolase di homepage, sengaja beda dari cover layanan supaya tidak muncul dua kali. */
export const homeGalleries = {
  khandamah: [khandamahBaru, khandama2, khandama4, khandama6],
  pelataran: [makkah2, makkah5, pelataran1b, nabawi4, nabawi6, pelataran7c],
  berkuda: [berkuda1, berkuda6, berkuda3, berkuda2, kuda3, berkuda7],
};
