import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: {
    template: "%s | RiskLens Technologies",
    default: "RiskLens Technologies | Adaptive Risk Monitoring Platform",
  },
  description: "RiskLens helps organizations monitor operational risks in real time, detect emerging threats, and make faster, data-driven decisions through an adaptive risk intelligence platform.",
  openGraph: {
    title: "RiskLens Technologies | Adaptive Risk Monitoring Platform",
    description: "See risk earlier. Respond faster. Protect what matters.",
    url: "https://risklens.example.com",
    siteName: "RiskLens Technologies",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RiskLens Technologies | Adaptive Risk Monitoring Platform",
    description: "See risk earlier. Respond faster. Protect what matters.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jetbrainsMono.variable}`}>
        <Header />
        <main id="main-content">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
