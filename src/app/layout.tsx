import type { Metadata } from "next";
import { Instrument_Serif, DM_Sans, Courier_Prime } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import { CartDrawer } from "@/components/CartDrawer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CartFab } from "@/components/CartFab";

const display = Instrument_Serif({ subsets: ["latin", "latin-ext"], variable: "--font-display", weight: "400", style: ["normal", "italic"] });
const body = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-body" });
const mono = Courier_Prime({ subsets: ["latin", "latin-ext"], variable: "--font-mono", weight: ["400", "700"] });

export const metadata: Metadata = {
  title: "MOLA | Dünyadan Seçilmiş Specialty Kahveler",
  description: "Dünyanın dört bir yanından tek tek seçilmiş, taze kavrulmuş nitelikli kahveler.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <link href="https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css" rel="stylesheet" />
      </head>
      <body>
        <CartProvider>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <CartFab />
        </CartProvider>
      </body>
    </html>
  );
}
