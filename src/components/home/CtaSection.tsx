"use client";

import { FaMapMarkerAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import Link from "next/link";
import InquiryForm from "@/components/inquiry/InquiryForm";

export default function CtaSection() {
  return (
    <section className="bg-[#141617] py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Form */}
          <div>
            <InquiryForm compact />
          </div>

          {/* Right: Contact Info */}
          <div className="flex flex-col justify-center text-white">
            <h2 className="font-heading text-[28px] font-bold md:text-[36px] lg:text-[42px]">
              Get a Free Quote from YIMU
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-gray-400">
              Tell us your requirements and our expert team will provide a
              customized solution and competitive quotation within 24 hours.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#f18336]/20">
                  <FaEnvelope className="h-5 w-5 text-[#f18336]" />
                </div>
                <div>
                  <h4 className="font-heading text-[17px] font-semibold">Email</h4>
                  <a
                    href="mailto:yangjiying5089@gmail.com"
                    className="text-[15px] text-gray-400 transition-colors hover:text-[#f18336]"
                  >
                    yangjiying5089@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#f18336]/20">
                  <FaWhatsapp className="h-5 w-5 text-[#f18336]" />
                </div>
                <div>
                  <h4 className="font-heading text-[17px] font-semibold">WhatsApp</h4>
                  <a
                    href="https://wa.me/8618254145089"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] text-gray-400 transition-colors hover:text-[#f18336]"
                  >
                    +86 18254145089
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#f18336]/20">
                  <FaMapMarkerAlt className="h-5 w-5 text-[#f18336]" />
                </div>
                <div>
                  <h4 className="font-heading text-[17px] font-semibold">Location</h4>
                  <p className="text-[15px] text-gray-400">
                    Shandong Province, China
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border-2 border-white/30 px-7 py-3 text-[15px] font-semibold text-white transition-all hover:border-[#f18336] hover:bg-[#f18336]"
              >
                More Contact Options
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
