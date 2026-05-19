import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alvito Fahriel | Frontend Developer",
  description:
    "A personal portfolio.",
  keywords: [
    "Frontend Developer",
    "Informatics Student",
    "Next.js Portfolio",
    "React Developer",
    "Alvito Fahriel"
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
