"use client";

import { useEffect, useState } from "react";

export function useMediaFlags() {
  const [flags, setFlags] = useState({
    isDesktop: false,
    isCoarsePointer: true,
    prefersReducedMotion: false,
  });

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () =>
      setFlags({
        isDesktop: desktop.matches,
        isCoarsePointer: coarse.matches,
        prefersReducedMotion: motion.matches,
      });

    update();
    desktop.addEventListener("change", update);
    coarse.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      coarse.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return flags;
}
