import type { Metadata } from "next";
import { Alexandria, Cairo, Inter } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap"
});

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  variable: "--font-alexandria",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://resalaa-courses.local"),
  title: {
    default: "دروس تقوية مصر الجديدة | جمعية رسالة للأعمال الخيرية",
    template: "%s | دروس تقوية مصر الجديدة"
  },
  description:
    "تجربة تطوعية تعليمية تابعة لجمعية رسالة للأعمال الخيرية - فرع مصر الجديدة، تجمع بين التعليم والمسؤولية والعمل الجماعي وصناعة أثر حقيقي في حياة الطلاب.",
  keywords: ["دروس تقوية مصر الجديدة", "جمعية رسالة", "Resala", "تطوع", "تعليم", "دروس تقوية", "مصر الجديدة"],
  openGraph: {
    title: "دروس تقوية مصر الجديدة | جمعية رسالة للأعمال الخيرية",
    description: "تجربة تطوعية تعليمية إنسانية ومنظمة، هدفها دعم الطلاب وبناء مساحة حقيقية للتعلم والمسؤولية والعمل الجماعي.",
    type: "website",
    locale: "ar_EG",
    images: ["/assets/resalaa-new-logo.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "دروس تقوية مصر الجديدة | جمعية رسالة للأعمال الخيرية",
    description: "شارك في تجربة تعليمية تطوعية لها أثر حقيقي في حياة الطلاب."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${alexandria.variable} ${inter.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
