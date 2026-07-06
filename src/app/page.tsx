import type { Metadata } from "next";
import HeroCarousel from "@/components/home/HeroCarousel";
import HomeTitle from "@/components/home/HomeTitle";
import StatsBar from "@/components/home/StatsBar";
import ProductShowcase from "@/components/home/ProductShowcase";
import SolutionsSection from "@/components/home/SolutionsSection";
import PartnerBanner from "@/components/home/PartnerBanner";
import NewsGrid from "@/components/home/NewsGrid";
import CtaSection from "@/components/home/CtaSection";

export const metadata: Metadata = {
  title: "YIMU | Home Energy Storage Battery Manufacturer",
  description:
    "YIMU is a leading manufacturer of LiFePO4 home energy storage batteries. Wall-mounted, rack-mounted, stackable, and all-in-one ESS solutions. CE/RoHS/UN38.3 certified. Factory direct price. Get a quote now.",
};

export default function HomePage() {
  return (
    <>
      {/* ① Hero Carousel */}
      <HeroCarousel />

      {/* ② H1 Title Section */}
      <HomeTitle />

      {/* ③ Stats Bar */}
      <StatsBar />

      {/* ④ Product Series Showcase */}
      <ProductShowcase />

      {/* ⑤ Solutions */}
      <SolutionsSection />

      {/* ⑥ Partner / Certifications */}
      <PartnerBanner />

      {/* ⑦ News & Events */}
      <NewsGrid />

      {/* ⑧ CTA Inquiry Section */}
      <CtaSection />
    </>
  );
}
