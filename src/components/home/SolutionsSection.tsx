"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";

const solutions = [
  {
    title: "Home Energy Solutions",
    description:
      "Complete residential energy storage systems for solar self-consumption, backup power, and off-grid living. 5-30kWh scalable solutions.",
    href: "/solutions#home",
    image: "/images/hero/slide-1.jpg",
  },
  {
    title: "Commercial Solar Solutions",
    description:
      "Commercial & industrial battery storage systems from 100kWh to 2MWh. Peak shaving, demand response, and microgrid applications.",
    href: "/solutions#commercial",
    image: "/images/hero/slide-2.jpg",
  },
];

export default function SolutionsSection() {
  return (
    <section className="bg-[#f9f9fb] py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-[28px] font-bold text-[#141617] md:text-[36px] lg:text-[42px]">
            Energy Solutions
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-[#46494a]">
            Tailored energy storage solutions for every application scenario.
          </p>
          <div className="mx-auto mt-4 h-[3px] w-[60px] rounded-full bg-[#f18336]" />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {solutions.map((solution, i) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              <Link
                href={solution.href}
                className="group relative flex h-[320px] items-end overflow-hidden rounded-2xl md:h-[380px]"
              >
                {/* Gradient background */}
                <div
                  className={`absolute inset-0 ${
                    i === 0
                      ? "bg-gradient-to-br from-[#141617] to-[#212934]"
                      : "bg-gradient-to-br from-[#f18336] to-[#e07528]"
                  }`}
                />
                {/* Decorative pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full border-[40px] border-white/20" />
                  <div className="absolute -bottom-10 -left-10 h-[200px] w-[200px] rounded-full border-[30px] border-white/20" />
                </div>
                <div className="relative z-10 p-8 md:p-10">
                  <h3 className="font-heading text-[24px] font-bold text-white md:text-[30px]">
                    {solution.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-white/80 md:text-[16px]">
                    {solution.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-white">
                    Learn More
                    <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
