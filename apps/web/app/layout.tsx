import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { schoolSettings } from "../lib/school-settings";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});
const defaultTitle = "SMK PU Negeri Bandung";
const defaultDescription =
  "Kenali SMK PU Negeri Bandung, mulai dari program keahlian dan fasilitas praktik hingga berita terbaru sekolah.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
  ),
  title: defaultTitle,
  description: defaultDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scheme-light motion-safe:scroll-smooth">
      <body
        className={`${jakarta.variable} min-h-screen bg-white font-sans text-slate-950 antialiased selection:bg-brand selection:text-on-brand`}
      >
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter settings={schoolSettings} />
      </body>
    </html>
  );
}
