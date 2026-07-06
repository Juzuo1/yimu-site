import type { Metadata } from "next";
import ProductCategorySection from "./ProductCategorySection";

export const metadata: Metadata = {
  title: "Products | Home Energy Storage Batteries | YIMU",
  description:
    "Explore YIMU's complete range of LiFePO4 energy storage batteries: wall-mounted, stackable, rack-mounted, all-in-one ESS, DC side, and BESS containers. CE/RoHS/UN38.3 certified.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative flex h-[300px] items-center justify-center bg-gradient-to-br from-[#141617] via-[#1a1d20] to-[#212934] md:h-[400px]">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center">
          <h1 className="font-heading text-[32px] font-bold text-white md:text-[48px]">
            Our Products
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-gray-300">
            Explore YIMU&apos;s complete range of LiFePO4 energy storage solutions
          </p>
        </div>
      </section>

      {/* Category Nav + Product Grid (client component for interactivity) */}
      <ProductCategorySection />

      {/* Bottom CTA */}
      <section className="bg-[#141617] py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div className="flex flex-col justify-center text-white">
              <h2 className="font-heading text-[28px] font-bold md:text-[36px]">
                Need a Custom Battery Solution?
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-gray-400">
                We provide OEM/ODM services with customizable voltage, capacity,
                and enclosure designs. Tell us your requirements and get a
                tailored quotation.
              </p>
            </div>
            {/* CTA form is loaded as client component below */}
          </div>
        </div>
      </section>
    </>
  );
}
