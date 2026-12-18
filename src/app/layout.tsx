import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "../components/layout/Navbar";
import SiteFooter from "../components/layout/SiteFooter";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SAHIL Multimedia — Web, Marketing & Software Solutions",
  description:
    "SAHIL Multimedia helps businesses grow with web development, digital marketing, business software, and certification consulting in Mumbai and Thane.",
  icons: {
    icon: [{ url: "/images/sahil-multimedia-tab.gif", type: "image/gif" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Navbar />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
