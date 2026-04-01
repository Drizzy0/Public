import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "CefPay — Beyond Banking",
  description:
    "Send money, pay bills, buy airtime — all in one secure app built for Cameroon.",
};

export default function RootLayout({
  children,
  }: {
    children: React.ReactNode;
  }) {
  return (
    <html lang="en">
      <body className={`${sora.variable} font-sora antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}