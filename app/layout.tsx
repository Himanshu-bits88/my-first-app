import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Himanshu Kumar - Muzaffarpur, Bihar, my personal portfolio",
  description: "Himanshu Kumar is a passionate software engineer and web developer based in Muzaffarpur, Bihar. Explore his personal portfolio to discover his projects, skills, and experience in the world of technology.",
  openGraph: {
    title: "Himanshu Kumar - Muzaffarpur, Bihar, my personal portfolio",
    description: "Himanshu Kumar is a passionate software engineer and web developer based in Muzaffarpur, Bihar. Explore his personal portfolio to discover his projects, skills, and experience in the world of technology.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
