import { FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import InquiryForm from "@/components/inquiry/InquiryForm";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[280px] items-center justify-center bg-gradient-to-br from-[#141617] via-[#1a1d20] to-[#212934] md:h-[350px]">
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center">
          <h1 className="font-heading text-[32px] font-bold text-white md:text-[48px]">
            Contact Us
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[16px] text-gray-300">
            Get in touch for inquiries, quotes, or partnership opportunities
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 lg:gap-16">
            {/* Left: Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="font-heading text-[28px] font-bold text-[#141617] md:text-[36px]">
                Get in Touch
              </h2>
              <p className="mt-3 text-[16px] text-[#46494a]">
                Our team is ready to assist you. Choose your preferred way to reach us.
              </p>
              <div className="mt-4 h-[3px] w-[60px] rounded-full bg-[#f18336]" />

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-xl bg-[#fde8d7]">
                    <FaEnvelope className="h-5 w-5 text-[#f18336]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-[17px] font-semibold text-[#141617]">Email</h3>
                    <a
                      href="mailto:yangjiying5089@gmail.com"
                      className="text-[15px] text-[#46494a] transition-colors hover:text-[#f18336]"
                    >
                      yangjiying5089@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-xl bg-[#fde8d7]">
                    <FaPhone className="h-5 w-5 text-[#f18336]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-[17px] font-semibold text-[#141617]">Phone</h3>
                    <a
                      href="tel:+8618254145089"
                      className="text-[15px] text-[#46494a] transition-colors hover:text-[#f18336]"
                    >
                      +86 18254145089
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-xl bg-[#fde8d7]">
                    <FaWhatsapp className="h-5 w-5 text-[#f18336]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-[17px] font-semibold text-[#141617]">WhatsApp</h3>
                    <a
                      href="https://wa.me/8618254145089"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] text-[#46494a] transition-colors hover:text-[#f18336]"
                    >
                      +86 18254145089
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-xl bg-[#fde8d7]">
                    <FaMapMarkerAlt className="h-5 w-5 text-[#f18336]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-[17px] font-semibold text-[#141617]">Address</h3>
                    <p className="text-[15px] text-[#46494a]">
                      Shandong Province, China
                    </p>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="mt-10 rounded-xl bg-[#f9f9fb] p-6">
                <h4 className="font-heading text-[16px] font-semibold text-[#141617]">Business Hours</h4>
                <p className="mt-2 text-[14px] text-[#46494a]">
                  Monday – Friday: 9:00 AM – 6:00 PM (UTC+8)
                  <br />
                  Saturday: 9:00 AM – 12:00 PM
                  <br />
                  Sunday: Closed
                </p>
                <p className="mt-2 text-[13px] text-[#9ea0a4]">
                  We respond to all inquiries within 24 hours on business days.
                </p>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
