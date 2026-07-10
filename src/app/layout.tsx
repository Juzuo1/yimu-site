import type { Metadata } from "next";
import { DM_Sans, Open_Sans } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "YIMU | Home Energy Storage Battery Manufacturer",
    template: "%s | YIMU Energy",
  },
  description:
    "YIMU is a leading manufacturer of LiFePO4 home energy storage batteries, including vertical, wall mounted, rack mounted, stackable, horizontal, and energy storage cabinet solutions.",
  keywords: [
    "home energy storage battery",
    "lifepo4 battery manufacturer",
    "vertical lithium battery",
    "wall mounted lithium battery",
    "rack mounted lithium battery",
    "stackable lithium battery",
    "horizontal lithium battery",
    "energy storage cabinet",
    "YIMU energy",
  ],
  authors: [{ name: "YIMU Energy" }],
  creator: "YIMU Energy",
  metadataBase: new URL("https://yimu-energy.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "YIMU Energy",
    title: "YIMU | Home Energy Storage Battery Manufacturer",
    description:
      "Leading LiFePO4 home energy storage battery manufacturer for vertical, wall mounted, rack mounted, stackable, horizontal, and cabinet solutions.",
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
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${openSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
