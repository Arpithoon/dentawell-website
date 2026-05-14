import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GeistSans } from 'geist/font/sans';
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "DentaWell | Precision Dentistry Reimagined",
  description: "Advanced pain-free dentistry with precision technology and compassionate care by Dr. Pallavi Dhama.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${inter.variable}`}>
      <body className="font-sans bg-primary text-white antialiased selection:bg-accent selection:text-primary">
        {children}
      </body>
    </html>
  );
}
