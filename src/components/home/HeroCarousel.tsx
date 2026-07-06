"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import Link from "next/link";

interface Slide {
  image: string;
  title: string;
  subtitle: string;
}

const slides: Slide[] = [
  {
    image: "/images/hero/slide-1.jpg",
    title: "Reliable Home Energy Storage\nBattery Manufacturer",
    subtitle:
      "LiFePO4 | Wall-Mounted | Rack-Mounted | Stackable | All-In-One ESS",
  },
  {
    image: "/images/hero/slide-2.jpg",
    title: "Factory Direct Pricing\nPremium Quality Batteries",
    subtitle:
      "CE / RoHS / UN38.3 Certified | 6000+ Cycle Life | 10-Year Warranty",
  },
  {
    image: "/images/hero/slide-3.jpg",
    title: "Power Your Future\nWith YIMU Energy",
    subtitle:
      "Global Shipping | 30+ Countries | 50,000+ Units Installed",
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

  // Auto-play
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-[500px] w-full overflow-hidden md:h-[600px] lg:h-[700px]">
      {/* Background gradient fallback (no images yet) */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#141617] via-[#1a1d20] to-[#212934]" />

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {/* Content overlay */}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 mx-auto max-w-[1400px] px-4 text-center lg:px-8">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-heading text-[32px] font-bold leading-tight text-white whitespace-pre-line md:text-[48px] lg:text-[60px]"
            >
              {slides[current].title}
            </motion.h1>
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="mx-auto mt-4 max-w-2xl text-[16px] text-gray-300 md:text-[18px]"
            >
              {slides[current].subtitle}
            </motion.p>
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#f18336] px-8 py-3.5 text-[16px] font-semibold text-white transition-all hover:bg-[#e07528] hover:shadow-lg hover:shadow-[#f18336]/25"
              >
                Get A Quote
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full border-2 border-white px-8 py-3.5 text-[16px] font-semibold text-white transition-all hover:bg-white hover:text-[#141617]"
              >
                View Products
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur transition-all hover:bg-white/30 md:block"
        aria-label="Previous slide"
      >
        <HiChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/10 p-3 text-white backdrop-blur transition-all hover:bg-white/30 md:block"
        aria-label="Next slide"
      >
        <HiChevronRight className="h-6 w-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === current ? "w-8 bg-[#f18336]" : "w-2.5 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
