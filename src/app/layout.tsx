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
    "YIMU is a leading manufacturer of LiFePO4 home energy storage batteries. Wall-mounted, rack-mounted, stackable, and all-in-one ESS solutions. CE/RoHS/UN38.3 certified. Factory direct price. Get a quote now.",
  keywords: [
    "home energy storage battery",
    "lifepo4 battery manufacturer",
    "wall mounted energy storage",
    "stackable lithium battery",
    "rack mounted battery",
    "solar battery storage",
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
      "Leading LiFePO4 home energy storage battery manufacturer. Wall-mounted, rack-mounted, stackable & all-in-one ESS. Factory direct price.",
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
