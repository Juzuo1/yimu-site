"use client";

import InquiryForm from "@/components/inquiry/InquiryForm";

interface Props {
  productName: string;
}

export default function ProductInquirySection({ productName }: Props) {
  return (
    <section id="inquiry" className="bg-[#141617] py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="flex flex-col justify-center text-white">
            <h2 className="font-heading text-[28px] font-bold md:text-[36px]">
              Interested in {productName}?
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-gray-400">
              Fill in the form and our team will send you a detailed quotation,
              datasheet, and shipping information within 24 hours.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2 text-[15px] text-gray-300">
                <svg className="h-5 w-5 text-[#f18336]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Factory direct price, no middlemen
              </div>
              <div className="flex items-center gap-2 text-[15px] text-gray-300">
                <svg className="h-5 w-5 text-[#f18336]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                CE / RoHS / UN38.3 certified
              </div>
              <div className="flex items-center gap-2 text-[15px] text-gray-300">
                <svg className="h-5 w-5 text-[#f18336]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Global shipping to 30+ countries
              </div>
            </div>
          </div>
          <InquiryForm prefillModel={productName} />
        </div>
      </div>
    </section>
  );
}
