import type { Metadata, Viewport } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pharmer - Distribuidora de OPMEs e Materiais Cirúrgicos",
  description:
    "Distribuidora Nacional de OPMEs e Materiais Cirúrgicos. Excelência, inovação e confiança para médicos, clínicas e hospitais em todo o Brasil.",
  metadataBase: new URL("https://pharmer.com.br"),
  openGraph: {
    title: "Pharmer - Distribuidora de OPMEs e Materiais Cirúrgicos",
    description:
      "Distribuidora Nacional de OPMEs e Materiais Cirúrgicos. Excelência, inovação e confiança para médicos, clínicas e hospitais.",
    url: "https://pharmer.com.br",
    siteName: "Pharmer",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1920,
        height: 1080,
        alt: "Centro cirúrgico — Pharmer OPMEs e Materiais Cirúrgicos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pharmer - Distribuidora de OPMEs e Materiais Cirúrgicos",
    description:
      "Distribuidora Nacional de OPMEs e Materiais Cirúrgicos. Excelência, inovação e confiança para médicos, clínicas e hospitais.",
    images: ["/images/hero.jpg"],
  },
  icons: {
    icon: [{ url: "/images/favicon.io.jpeg", type: "image/jpeg" }],
    shortcut: "/images/favicon.io.jpeg",
    apple: [{ url: "/images/favicon-chrome.io.jpeg", type: "image/jpeg" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#80009E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${syne.variable} ${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
