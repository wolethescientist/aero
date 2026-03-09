import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "../components/Footer";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
});

export const metadata: Metadata = {
  title: "ApsaAero LLC | Flight Data Monitoring, Aviation Analytics & Marine Investigation",
  description: "Industry-leading experts in aviation and marine accident investigation, FOQA/FDM software solutions, memory-level data recovery (MARS), and regulatory FDR/CVR readouts.",
  keywords: "Aviation Investigation, Marine Investigation, FOQA, Flight Data Monitoring, Flight Data Software, FDM, FDR Readouts, CVR Readouts, ApsaAero",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${quicksand.variable} ${quicksand.className}`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
