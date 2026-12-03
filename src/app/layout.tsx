import type { Metadata } from "next";
import { Mitr, Pixelify_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const mitr = Mitr({
  variable: "--font-mitr",
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700"],
});

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DogsQuest | รับฝึกสุนัข ครูฝึกสุนัข Force-free Training",
  description: "ทุกเกมคือบทเรียนที่สุนัขเลือกเอง",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${mitr.variable} ${pixelify.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="flex flex-1 flex-col bg-brand-cream">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
