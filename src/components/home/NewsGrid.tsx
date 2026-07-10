"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface NewsItem {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  slug: string;
  image: string;
}

const newsItems: NewsItem[] = [
  {
    title: "YIMU Showcases Next-Gen Energy Storage Solutions at SNEC 2026",
    excerpt:
      "YIMU presented its latest vertical, wall mounted, stackable, and cabinet battery systems at the SNEC 2026 exhibition in Shanghai.",
    date: "June 15, 2026",
    category: "Exhibition",
    slug: "yimu-snec-2026",
    image: "/images/cases/case-1.jpg",
  },
  {
    title: "How to Choose the Right Home Battery Size: 5-20kWh Guide",
    excerpt:
      "A comprehensive guide to help homeowners select the optimal battery capacity based on energy consumption, solar panel size, and backup needs.",
    date: "May 28, 2026",
    category: "Guide",
    slug: "choose-home-battery-size",
    image: "/images/cases/case-2.jpg",
  },
  {
    title: "LiFePO4 vs NCM Battery: Which Is Safer for Your Home?",
    excerpt:
      "Detailed comparison of LiFePO4 and NCM battery technologies covering safety, cycle life, cost, and suitability for residential energy storage.",
    date: "May 10, 2026",
    category: "Technology",
    slug: "lifepo4-vs-ncm",
    image: "/images/cases/case-1.jpg",
  },
  {
    title: "YIMU Completes 50MWh Residential Storage Project in South Africa",
    excerpt:
      "YIMU delivered 2,000+ wall mounted lithium battery units for a large-scale residential solar-plus-storage project across South Africa.",
    date: "April 22, 2026",
    category: "Case Study",
    slug: "south-africa-project",
    image: "/images/cases/case-2.jpg",
  },
];

export default function NewsGrid() {
  return (
    <section className="bg-[#f9f9fb] py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-[28px] font-bold text-[#141617] md:text-[36px] lg:text-[42px]">
            News &amp; Events
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-[#46494a]">
            Latest updates, industry insights, and company news from YIMU
            Energy.
          </p>
          <div className="mx-auto mt-4 h-[3px] w-[60px] rounded-full bg-[#f18336]" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newsItems.map((item, i) => (
            <motion.article
              key={item.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <Link
                href={`/blog/${item.slug}`}
                className="group block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Placeholder image */}
                <div className="flex h-[180px] items-center justify-center bg-gradient-to-br from-[#212934] to-[#141617]">
                  <span className="text-[14px] font-medium text-white/60">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <div className="mb-2 flex items-center gap-2 text-[12px] text-[#9ea0a4]">
                    <span className="rounded-full bg-[#fde8d7] px-2.5 py-0.5 text-[11px] font-medium text-[#f18336]">
                      {item.category}
                    </span>
                    <span>{item.date}</span>
                  </div>
                  <h3 className="font-heading text-[16px] font-semibold leading-snug text-[#141617] group-hover:text-[#f18336] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#46494a] line-clamp-2">
                    {item.excerpt}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full border-2 border-[#f18336] px-8 py-3 text-[15px] font-semibold text-[#f18336] transition-all hover:bg-[#f18336] hover:text-white"
          >
            View All Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
