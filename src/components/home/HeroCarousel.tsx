"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import Link from "next/link";
import Image from "next/image";

interface Slide {
  image: string;
  alt: string;
  title: string;
  subtitle: string;
}

const slides: Slide[] = [
  {
    image: "/images/hero/home-energy-storage-banner.png",
    alt: "YIMU home energy storage lithium battery product banner",
    title: "Home Energy Storage Battery Systems",
    subtitle:
      "Vertical, wall mounted, rack mounted, stackable, horizontal, and energy storage cabinet solutions.",
  },
  {
    image: "/images/hero/oem-odm-banner.png",
    alt: "YIMU OEM ODM home energy storage battery manufacturing banner",
    title: "OEM & ODM Manufacturing Support",
    subtitle:
      "Custom branding, tailored product configuration, and factory-direct cooperation.",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="bg-white">
      <div className="relative overflow-hidden bg-[linear-gradient(180deg,#eef4f8_0%,#f7fafc_100%)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-[1600px]">
              <div className="relative aspect-[2/1] w-full sm:aspect-[16/9] md:aspect-[1774/887]">
                <Image
                  src={slides[current].image}
                  alt={slides[current].alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-contain object-top"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={prev}
          className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#141617]/12 text-[#141617] backdrop-blur transition-all hover:bg-white/90 md:left-5"
          aria-label="Previous slide"
        >
          <HiChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={next}
          className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#141617]/12 text-[#141617] backdrop-blur transition-all hover:bg-white/90 md:right-5"
          aria-label="Next slide"
        >
          <HiChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="border-b border-[#e7edf3] bg-white">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-5 px-4 py-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#f18336]">
              Featured Banner
            </p>
            <h1 className="mt-2 font-heading text-[24px] font-bold text-[#141617] md:text-[32px]">
              {slides[current].title}
            </h1>
            <p className="mt-2 max-w-3xl text-[14px] leading-6 text-[#5a6470] md:text-[15px]">
              {slides[current].subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === current
                      ? "w-9 bg-[#f18336]"
                      : "w-2.5 bg-[#c8d2db] hover:bg-[#9cabb8]"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#f18336] px-7 py-3 text-[15px] font-semibold text-white transition-all hover:bg-[#e07528] hover:shadow-lg"
              >
                Get A Quote
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full border border-[#d6dee6] px-7 py-3 text-[15px] font-semibold text-[#141617] transition-all hover:border-[#f18336] hover:text-[#f18336]"
              >
                View Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
