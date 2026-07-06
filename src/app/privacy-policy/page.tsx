import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | YIMU Energy",
  description:
    "Privacy policy for YIMU Energy website inquiries, contact forms, and business communication.",
};

const sections = [
  {
    title: "Information We Collect",
    body: "When you submit an inquiry, we may collect your name, company name, email, phone or WhatsApp number, country, product interest, quantity, and message details.",
  },
  {
    title: "How We Use Information",
    body: "We use submitted information to respond to inquiries, prepare quotations, recommend suitable battery products, provide documentation, and support business communication.",
  },
  {
    title: "Data Sharing",
    body: "YIMU does not sell personal information. We may share necessary details with logistics, certification, or technical partners only when required to support your requested project.",
  },
  {
    title: "Data Retention",
    body: "Inquiry information may be retained for sales follow-up, warranty support, and business record purposes unless deletion is requested and no legal or contractual reason requires retention.",
  },
  {
    title: "Your Choices",
    body: "You may contact YIMU to request correction or deletion of submitted business contact information, subject to reasonable identity and project verification.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="relative flex h-[260px] items-center justify-center bg-gradient-to-br from-[#141617] via-[#1a1d20] to-[#212934] md:h-[320px]">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center">
          <h1 className="font-heading text-[32px] font-bold text-white md:text-[48px]">
            Privacy Policy
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-gray-300">
            How YIMU handles website inquiry and business contact information
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[860px] px-4 lg:px-8">
          <p className="text-[14px] font-medium text-[#9ea0a4]">
            Last updated: July 6, 2026
          </p>
          <div className="mt-8 space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-heading text-[24px] font-bold text-[#141617]">
                  {section.title}
                </h2>
                <p className="mt-3 text-[15px] leading-8 text-[#46494a]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-10 rounded-xl bg-[#f9f9fb] p-6">
            <h2 className="font-heading text-[22px] font-bold text-[#141617]">
              Contact
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#46494a]">
              For privacy questions or data requests, contact YIMU at{" "}
              <a
                href="mailto:yangjiying5089@gmail.com"
                className="font-semibold text-[#f18336] hover:underline"
              >
                yangjiying5089@gmail.com
              </a>
              .
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center justify-center rounded-full bg-[#f18336] px-6 py-3 text-[15px] font-semibold text-white transition-all hover:bg-[#e07528]"
            >
              Contact YIMU
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
