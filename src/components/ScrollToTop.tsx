import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/** Pindah halaman selalu mulai dari atas. Tombol back/forward browser tetap ke posisi terakhir. */
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, navigationType]);

  return null;
};

export default ScrollToTop;
