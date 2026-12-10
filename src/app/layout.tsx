import type { Metadata } from "next";
import "./globals.css";
import { portfolioConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: portfolioConfig.seo.title,
  description: portfolioConfig.seo.description,
  keywords: [
    "Jaya Naga Sri Narina",
    "AI and Machine Learning Portfolio",
    "Python Developer",
    "Full-Stack Developer",
    "Next.js Portfolio",
    "Scikit-learn",
    "XGBoost",
    "FastAPI",
  ],
  authors: [{ name: portfolioConfig.person.name }],
  openGraph: {
    title: portfolioConfig.seo.title,
    description: portfolioConfig.seo.description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-[#04060d] font-sans text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
