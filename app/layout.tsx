import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import CookieBanner from "@/components/CookieBanner";
import LiveChat from "@/components/LiveChat";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "CefPay — Beyond Banking",
  description:
    "Send money, pay bills, buy airtime — all in one secure app built for Cameroon.",
  openGraph: {
    title: "CefPay — Beyond Banking",
    description:
      "Send money, pay bills, buy airtime — all in one secure app built for Cameroon.",
    url: "https://cefpay.cm",
    siteName: "CefPay",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CefPay — Beyond Banking",
    description:
      "Send money, pay bills, buy airtime — all in one secure app built for Cameroon.",
  },
  metadataBase: new URL("https://cefpay.cm"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${sora.variable} font-sora antialiased`}>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CookieBanner />
          <LiveChat />
        </Providers>
      </body>
    </html>
  );
}