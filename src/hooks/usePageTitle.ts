import { useEffect } from "react";

const DEFAULT_TITLE = "Valeoora Art | Jasa Fotografi & Videografi di Tanah Suci";

/** Judul tab browser per halaman. Tanpa argumen memakai judul utama. */
export const usePageTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} | Valeoora Art` : DEFAULT_TITLE;
  }, [title]);
};
