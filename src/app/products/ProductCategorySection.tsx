"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { categories, getProductsByCategory } from "../../../content/products";
import type { Product } from "../../../content/products";
import InquiryForm from "@/components/inquiry/InquiryForm";

export default function ProductCategorySection() {
  const [activeCategory, setActiveCategory] = useState(categories[0].slug);
  const activeCategoryData = categories.find((c) => c.slug === activeCategory);

  useEffect(() => {
    const syncCategoryFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (categories.some((cat) => cat.slug === hash)) {
        setActiveCategory(hash);
      }
    };

    syncCategoryFromHash();
    window.addEventListener("hashchange", syncCategoryFromHash);
    return () => window.removeEventListener("hashchange", syncCategoryFromHash);
  }, []);

  const handleCategoryChange = (slug: string) => {
    setActiveCategory(slug);
    window.history.replaceState(null, "", `#${slug}`);
  };

  return (
    <>
      {/* Sticky Category Nav */}
      <nav className="sticky top-[72px] z-40 border-b border-gray-100 bg-white shadow-sm">
        <div className="mx-auto max-w-[1400px] overflow-x-auto px-4 lg:px-8">
          <div className="flex gap-0">
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => handleCategoryChange(cat.slug)}
                className={`whitespace-nowrap px-5 py-4 text-[14px] font-medium transition-all md:px-6 md:text-[15px] ${
                  activeCategory === cat.slug
                    ? "border-b-[3px] border-[#f18336] text-[#f18336]"
                    : "text-[#46494a] hover:text-[#f18336]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Product Grid */}
      <section id={activeCategory} className="bg-[#f9f9fb] py-12 md:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          {/* Category Description */}
          <div className="mb-10">
            <h2 className="font-heading text-[28px] font-bold text-[#141617] md:text-[36px]">
              {activeCategoryData?.name}
            </h2>
            <p className="mt-2 max-w-3xl text-[15px] text-[#46494a]">
              {activeCategoryData?.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="wait">
              {getProductsByCategory(activeCategory).map((product: Product, i: number) => (
                <motion.div
                  key={product.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="group block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
                  >
                    {product.categorySlug === "vertical" ? (
                      <div className="relative h-[220px] overflow-hidden bg-white">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div className="flex h-[220px] items-center justify-center bg-gradient-to-br from-[#fde8d7]/30 to-[#f9f9fb]">
                        <div className="text-center">
                          <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-full bg-[#fde8d7]">
                            <svg className="h-7 w-7 text-[#f18336]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                          </div>
                          <span className="text-[14px] font-medium text-[#f18336]">{product.voltage}</span>
                        </div>
                      </div>
                    )}
                    <div className="p-5">
                      <h3 className="font-heading text-[18px] font-semibold text-[#141617] group-hover:text-[#f18336] transition-colors">
                        {product.name}
                      </h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#f9f9fb] px-3 py-1 text-[12px] font-medium text-[#46494a]">{product.voltage}</span>
                        <span className="rounded-full bg-[#f9f9fb] px-3 py-1 text-[12px] font-medium text-[#46494a]">{product.capacity}</span>
                        <span className="rounded-full bg-green-50 px-3 py-1 text-[12px] font-medium text-green-600">{product.cycleLife}</span>
                      </div>
                      <p className="mt-3 text-[14px] leading-relaxed text-[#46494a] line-clamp-2">
                        {product.description}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-medium text-[#f18336]">
                        View Details
                        <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {getProductsByCategory(activeCategory).length === 0 && (
            <div className="py-20 text-center">
              <p className="text-[18px] text-[#46494a]">Products coming soon for this category.</p>
              <Link href="/contact" className="mt-4 inline-flex items-center justify-center rounded-full bg-[#f18336] px-6 py-3 text-[15px] font-semibold text-white transition-all hover:bg-[#e07528]">
                Contact Us for Custom Requirements
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA Form */}
      <section className="bg-[#141617] py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="flex flex-col justify-center text-white">
              <h2 className="font-heading text-[28px] font-bold md:text-[36px]">
                Need a Custom Energy Storage Solution?
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-gray-400">
                We provide OEM/ODM services with customizable voltage, capacity,
                cabinet structure, and branding options. Tell us your
                requirements and get a tailored quotation.
              </p>
            </div>
            <InquiryForm compact />
          </div>
        </div>
      </section>
    </>
  );
}
