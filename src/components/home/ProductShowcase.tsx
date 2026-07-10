"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { categories, getProductsByCategory } from "../../../content/products";

const showcaseItems = categories.map((category) => {
  const models = getProductsByCategory(category.slug);

  return {
    name: category.name,
    slug: category.slug,
    description: category.description,
    specs: models.map((product) => product.capacity).join(" / "),
    image: models[0]?.image || "",
  };
});

export default function ProductShowcase() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-[28px] font-bold text-[#141617] md:text-[36px] lg:text-[42px]">
            YIMU Product Series
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-[#46494a]">
            Explore our full range of LiFePO4 energy storage solutions for home
            and commercial applications.
          </p>
          <div className="mx-auto mt-4 h-[3px] w-[60px] rounded-full bg-[#f18336]" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {showcaseItems.map((product, i) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Link
                href={`/products#${product.slug}`}
                className="group block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
              >
                {product.slug === "vertical" ? (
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
                  <div className="flex h-[220px] items-center justify-center bg-gradient-to-br from-[#fde8d7]/50 to-[#f9f9fb]">
                    <span className="px-6 text-center font-heading text-[20px] font-semibold text-[#f18336]">
                      {product.name}
                    </span>
                  </div>
                )}
                <div className="p-5">
                  <h3 className="font-heading text-[18px] font-semibold text-[#141617] transition-colors group-hover:text-[#f18336]">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-[14px] font-medium text-[#f18336]">
                    {product.specs}
                  </p>
                  <p className="mt-3 line-clamp-3 text-[14px] leading-relaxed text-[#46494a]">
                    {product.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-medium text-[#f18336]">
                    Learn More
                    <svg
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
