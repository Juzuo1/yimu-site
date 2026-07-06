import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ | YIMU Energy",
  description:
    "Frequently asked questions about YIMU LiFePO4 energy storage batteries, OEM service, inverter compatibility, warranty, shipping, and certifications.",
};

const faqs = [
  {
    q: "What battery chemistry does YIMU use?",
    a: "YIMU energy storage products use LiFePO4 cells, a chemistry widely selected for residential and commercial storage because of its safety profile, long cycle life, and stable performance.",
  },
  {
    q: "Can YIMU batteries work with my inverter brand?",
    a: "Most YIMU low-voltage and high-voltage systems support CAN and RS485 communication. Share the inverter brand and model, and our team will confirm protocol compatibility.",
  },
  {
    q: "Do you support OEM or ODM orders?",
    a: "Yes. YIMU can support custom branding, packaging, voltage, capacity, cabinet design, BMS communication settings, and documentation for qualified distributor and project orders.",
  },
  {
    q: "What certifications are available?",
    a: "Available documentation can include CE, RoHS, UN38.3, MSDS, IEC 62619, and related transport documents depending on the product model and destination market.",
  },
  {
    q: "What is the warranty period?",
    a: "Most YIMU LiFePO4 storage batteries are offered with a 10-year warranty. Final terms depend on model, project conditions, and purchase agreement.",
  },
  {
    q: "How fast can I get a quotation?",
    a: "For clear inquiries with capacity, quantity, inverter brand, and destination country, the sales team usually prepares a quotation within 24 hours on business days.",
  },
];

export default function FaqPage() {
  return (
    <>
      <section className="relative flex h-[280px] items-center justify-center bg-gradient-to-br from-[#141617] via-[#1a1d20] to-[#212934] md:h-[350px]">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center">
          <h1 className="font-heading text-[32px] font-bold text-white md:text-[48px]">
            FAQ
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-gray-300">
            Common questions from importers, installers, and energy storage project owners
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[960px] px-4 lg:px-8">
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item.q} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <h2 className="font-heading text-[19px] font-bold text-[#141617]">
                  {item.q}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#46494a]">
                  {item.a}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-[#141617] p-6 text-white md:p-8">
            <h2 className="font-heading text-[24px] font-bold">Still have a question?</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-gray-400">
              Send your product requirements and our engineering team will help match the right battery solution.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-[#f18336] px-7 py-3 text-[15px] font-semibold text-white transition-all hover:bg-[#e07528]"
            >
              Ask YIMU
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
