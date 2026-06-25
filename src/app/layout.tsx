import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import WhatsAppButton from "./components/WhatsAppButton";
import CookieConsent from "./components/CookieConsent";
import LanguageModal from "./components/LanguageModal";
import { LanguageProvider } from "./components/LanguageContext";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "1000"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LUMIERE - Beauty & Elegance",
  description: "Luxury skincare and beauty crafted for you.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={cairo.variable}>
      <body>
        <LanguageProvider>
          <LanguageModal />
          <Header />
          <main>{children}</main>
          <WhatsAppButton />
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}