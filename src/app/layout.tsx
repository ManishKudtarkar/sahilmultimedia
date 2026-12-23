import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "../components/layout/Navbar";
import LoadingScreen from "../components/layout/LoadingScreen";
import MotionProvider from "../components/layout/MotionProvider";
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
    icon: [{ url: "/images/sahil-favicon.png", type: "image/png" }],
    apple: [{ url: "/images/sahil-favicon.png", type: "image/png" }],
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
        <MotionProvider>
          <LoadingScreen />
          <Navbar />
          {children}
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
