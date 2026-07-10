import type { Metadata } from "next";
import Link from "next/link";
import { FaDownload, FaFileAlt, FaShieldAlt } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Download Center | YIMU Energy",
  description:
    "Download YIMU product catalogs, datasheets, certification lists, and installation documents for LiFePO4 energy storage batteries.",
};

const resources = [
  {
    title: "Product Catalog",
    type: "PDF",
    desc: "Complete overview of vertical, wall mounted, rack mounted, stackable, horizontal, and energy storage cabinet product series.",
    icon: FaFileAlt,
  },
  {
    title: "Technical Datasheets",
    type: "PDF",
    desc: "Model-level voltage, capacity, cycle life, dimensions, BMS communication, and application parameters.",
    icon: FaDownload,
  },
  {
    title: "Certification Package",
    type: "PDF",
    desc: "Available CE, RoHS, UN38.3, MSDS, IEC, and transport documentation for importer review.",
    icon: FaShieldAlt,
  },
];

export default function DownloadPage() {
  return (
    <>
      <section className="relative flex h-[280px] items-center justify-center bg-gradient-to-br from-[#141617] via-[#1a1d20] to-[#212934] md:h-[350px]">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center">
          <h1 className="font-heading text-[32px] font-bold text-white md:text-[48px]">
            Download Center
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-gray-300">
            Product documents and technical files for faster project evaluation
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {resources.map(({ title, type, desc, icon: Icon }) => (
              <div key={title} className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fde8d7] text-[#f18336]">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <h2 className="font-heading text-[20px] font-bold text-[#141617]">
                    {title}
                  </h2>
                  <span className="rounded-full bg-[#f9f9fb] px-3 py-1 text-[12px] font-medium text-[#46494a]">
                    {type}
                  </span>
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-[#46494a]">
                  {desc}
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-[#f18336] px-5 py-2.5 text-[14px] font-semibold text-white transition-all hover:bg-[#e07528]"
                >
                  Request File
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-xl bg-[#f9f9fb] p-6 md:p-8">
            <h2 className="font-heading text-[24px] font-bold text-[#141617]">
              Need matched documents for customs or tender review?
            </h2>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#46494a]">
              Tell us the target model, destination market, and required standards. Our team will prepare the relevant datasheets and certificates for your project.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center justify-center rounded-full border-2 border-[#f18336] px-7 py-3 text-[15px] font-semibold text-[#f18336] transition-all hover:bg-[#f18336] hover:text-white"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
