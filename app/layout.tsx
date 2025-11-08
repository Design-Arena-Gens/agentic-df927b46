import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import ThemeInitializer from "@/components/theme-initializer";

export const metadata: Metadata = {
  title: "Agent Singe Vlog",
  description:
    "Agent créatif qui orchestre une histoire de singe vlogueur, un prompt vidéo Veo 3 et un plan de publication YouTube."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <ThemeInitializer />
        {children}
      </body>
    </html>
  );
}
