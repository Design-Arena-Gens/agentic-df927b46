"use client";

import { useEffect } from "react";

export default function ThemeInitializer() {
  useEffect(() => {
    const fallback = "light";
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = (value: "light" | "dark") => {
      document.documentElement.dataset.theme = value;
    };

    apply(media.matches ? "dark" : fallback);

    const listener = (event: MediaQueryListEvent) => {
      apply(event.matches ? "dark" : fallback);
    };

    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  return null;
}
