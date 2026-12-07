import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Where to Pray? — Davao del Norte Masjid Finder",
  description:
    "Find nearby masjids, accurate iqamah times, wudu & women's section facilities, and Qibla direction across Davao del Norte.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-slate-50 font-sans text-slate-900">
        {children}
      </body>
    </html>
  );
}
