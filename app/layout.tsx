import type { Metadata } from "next";
import { Hanken_Grotesk , Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import { ViewTransitions } from "next-view-transitions";
import Footer from "@/components/footer";
import { Toaster } from "sonner";
import { SoundProvider } from "@web-kits/audio/react";
// import WalkingCharacters from "@/components/walking-characters";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Forzun",
  description: "Forzun Portfolio",
  icons: {
    icon: "/logo/forzun-icon.avif",
  },
};

<Toaster />;
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`relative ${hankenGrotesk.className} ${instrumentSerif.variable} antialiased [--pattern-fg:var(--color-neutral-950)]/5  selection:bg-neutral-400 selection:text-white`}
        >
          <SoundProvider>
            <Toaster position="top-center" />
            <Navbar />
            {children}
            <Footer />
            {/* <WalkingCharacters /> */}
          </SoundProvider>
        </body>
      </html>
    </ViewTransitions>
  );
}
