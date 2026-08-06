import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ParticlesBackground from "@/components/ParticlesBackground";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PORTFOLIO_DATA.personalInfo.name} | Computer Science Engineering Portfolio`,
  description:
    "Personal portfolio of Dhruv Jain, a Computer Science Engineering student specializing in Full Stack Web Development (MERN, Next.js) and GenAI applications.",
  keywords: [
    "Dhruv Jain",
    "Computer Science Student",
    "Full Stack Developer",
    "Next.js Developer",
    "MERN Stack",
    "GenAI Engineer",
    "Portfolio",
    "React",
    "TypeScript",
    "Tailwind CSS",
  ],
  authors: [{ name: PORTFOLIO_DATA.personalInfo.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${PORTFOLIO_DATA.personalInfo.name} | CS Engineering Portfolio`,
    description: PORTFOLIO_DATA.personalInfo.bio,
    siteName: `${PORTFOLIO_DATA.personalInfo.name} Portfolio`,
    images: [
      {
        url: PORTFOLIO_DATA.personalInfo.avatarUrl,
        width: 800,
        height: 800,
        alt: PORTFOLIO_DATA.personalInfo.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PORTFOLIO_DATA.personalInfo.name,
    description: PORTFOLIO_DATA.personalInfo.bio,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PORTFOLIO_DATA.personalInfo.name,
    jobTitle: PORTFOLIO_DATA.personalInfo.title,
    description: PORTFOLIO_DATA.personalInfo.bio,
    email: PORTFOLIO_DATA.personalInfo.email,
    sameAs: [
      PORTFOLIO_DATA.personalInfo.githubUrl,
      PORTFOLIO_DATA.personalInfo.linkedinUrl,
    ],
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} bg-[#07090e] text-zinc-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-200 relative min-h-screen`}
      >
        <ScrollProgress />
        <CustomCursor />
        <ParticlesBackground />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
