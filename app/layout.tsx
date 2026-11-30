import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Utkarsh Jadhav | Software Developer, AI Enthusiast & Student Leader",
  description:
    "Explore the portfolio of Utkarsh Jadhav, a B.Tech Information Technology student at Bharati Vidyapeeth College of Engineering, Pune, showcasing software development projects, AI innovation, technical skills, leadership experience and certifications.",
  applicationName: "Utkarsh Jadhav Portfolio",
  keywords: [
    "Utkarsh Jadhav",
    "Software Developer",
    "Full-Stack Developer",
    "Generative AI",
    "B.Tech Information Technology",
    "Pune",
    "Student Leadership",
  ],
  openGraph: {
    title: "Utkarsh Jadhav | Software Developer, AI Enthusiast & Student Leader",
    description:
      "Building with Technology. Leading with Ideas. Explore projects, experience, skills and learning.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Utkarsh Jadhav | Software Developer, AI Enthusiast & Student Leader",
    description:
      "Building with Technology. Leading with Ideas. Explore projects, experience, skills and learning.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f3ef",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
