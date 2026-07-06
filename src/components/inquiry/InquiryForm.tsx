"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Turnstile from "react-turnstile";

const inquirySchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  companyName: z.string().optional(),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(6, "Phone is required"),
  country: z.string().optional(),
  productModel: z.string().optional(),
  quantity: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  agreePrivacy: z.literal(true, {
    message: "You must agree to the privacy policy",
  }),
});

type InquiryFormData = z.infer<typeof inquirySchema>;

const countries = [
  "United States", "Germany", "United Kingdom", "France", "Italy",
  "Spain", "Netherlands", "Belgium", "Australia", "Canada",
  "South Africa", "Nigeria", "Kenya", "Ghana", "Tanzania",
  "India", "Pakistan", "Bangladesh", "Philippines", "Vietnam",
  "Thailand", "Indonesia", "Malaysia", "Singapore",
  "United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait",
  "Brazil", "Mexico", "Chile", "Argentina", "Colombia",
  "Other",
];

const productModels = [
  "Wall Mounted - 5kWh",
  "Wall Mounted - 10kWh",
  "Wall Mounted - 15kWh",
  "Wall Mounted - 20kWh",
  "Stackable - High Voltage",
  "Stackable - Low Voltage",
  "Rack Mounted - Low Voltage",
  "Rack Mounted - High Voltage",
  "All In One ESS",
  "DC Side - 112kWh",
  "DC Side - 225kWh",
  "BESS Container",
  "Not Sure / Need Recommendation",
];

const turnstileSiteKey =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA";

interface InquiryFormProps {
  compact?: boolean;
  prefillModel?: string;
  className?: string;
}

export default function InquiryForm({
  compact = false,
  prefillModel = "",
  className = "",
}: InquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [turnstileToken, setTurnstileToken] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { productModel: prefillModel },
  });

  const onSubmit = async (data: InquiryFormData) => {
    if (!turnstileToken) {
      alert("Please complete the security check.");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, turnstileToken }),
      });
      if (res.ok) {
        setStatus("success");
        setTurnstileToken("");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className={`rounded-xl bg-white p-8 text-center shadow-lg ${className}`}>
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-[22px] font-bold text-[#141617]">Thank You!</h3>
        <p className="mt-2 text-[#46494a]">
          Your inquiry has been submitted. We will reply within 24 hours.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-4 text-[14px] font-medium text-[#f18336] hover:underline"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={`rounded-xl bg-white p-6 shadow-lg md:p-8 ${className}`}
    >
      <h3 className="mb-6 font-heading text-[24px] font-bold text-[#141617]">
        Get a Free Quote
      </h3>
      <p className="mb-6 -mt-4 text-[14px] text-[#46494a]">
        Fill in the form and our team will reply within 24 hours.
      </p>

      <div className={`grid gap-4 ${compact ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"}`}>
        {/* Full Name */}
        <div>
          <label className="mb-1 block text-[13px] font-medium text-[#141617]">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            {...register("fullName")}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-[14px] text-[#141617] outline-none transition-colors focus:border-[#f18336] focus:ring-1 focus:ring-[#f18336]"
            placeholder="Your full name"
          />
          {errors.fullName && (
            <p className="mt-1 text-[12px] text-red-500">{errors.fullName.message}</p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label className="mb-1 block text-[13px] font-medium text-[#141617]">
            Company Name
          </label>
          <input
            {...register("companyName")}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-[14px] text-[#141617] outline-none transition-colors focus:border-[#f18336] focus:ring-1 focus:ring-[#f18336]"
            placeholder="Your company"
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-1 block text-[13px] font-medium text-[#141617]">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            {...register("email")}
            type="email"
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-[14px] text-[#141617] outline-none transition-colors focus:border-[#f18336] focus:ring-1 focus:ring-[#f18336]"
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="mt-1 text-[12px] text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="mb-1 block text-[13px] font-medium text-[#141617]">
            Phone / WhatsApp <span className="text-red-500">*</span>
          </label>
          <input
            {...register("phone")}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-[14px] text-[#141617] outline-none transition-colors focus:border-[#f18336] focus:ring-1 focus:ring-[#f18336]"
            placeholder="+86 1xx xxxx xxxx"
          />
          {errors.phone && (
            <p className="mt-1 text-[12px] text-red-500">{errors.phone.message}</p>
          )}
        </div>

        {/* Country */}
        {!compact && (
          <div>
            <label className="mb-1 block text-[13px] font-medium text-[#141617]">
              Country
            </label>
            <select
              {...register("country")}
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-[14px] text-[#141617] outline-none transition-colors focus:border-[#f18336] focus:ring-1 focus:ring-[#f18336]"
            >
              <option value="">Select Country</option>
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        )}

        {/* Product Model */}
        {!compact && (
          <div>
            <label className="mb-1 block text-[13px] font-medium text-[#141617]">
              Product Model
            </label>
            <select
              {...register("productModel")}
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-[14px] text-[#141617] outline-none transition-colors focus:border-[#f18336] focus:ring-1 focus:ring-[#f18336]"
            >
              <option value="">Select Model</option>
              {productModels.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Quantity - compact view */}
      {compact && (
        <div className="mt-4">
          <label className="mb-1 block text-[13px] font-medium text-[#141617]">
            Quantity (pcs)
          </label>
          <input
            {...register("quantity")}
            type="number"
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-[14px] text-[#141617] outline-none transition-colors focus:border-[#f18336] focus:ring-1 focus:ring-[#f18336]"
            placeholder="e.g. 100"
          />
        </div>
      )}

      {/* Quantity - full view */}
      {!compact && (
        <div className="mt-4">
          <label className="mb-1 block text-[13px] font-medium text-[#141617]">
            Quantity (pcs)
          </label>
          <input
            {...register("quantity")}
            type="number"
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-[14px] text-[#141617] outline-none transition-colors focus:border-[#f18336] focus:ring-1 focus:ring-[#f18336]"
            placeholder="e.g. 100"
          />
        </div>
      )}

      {/* Message */}
      <div className="mt-4">
        <label className="mb-1 block text-[13px] font-medium text-[#141617]">
          Your Message <span className="text-red-500">*</span>
        </label>
        <textarea
          {...register("message")}
          rows={4}
          className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-[14px] text-[#141617] outline-none transition-colors focus:border-[#f18336] focus:ring-1 focus:ring-[#f18336] resize-none"
          placeholder="Tell us about your project requirements..."
        />
        {errors.message && (
          <p className="mt-1 text-[12px] text-red-500">{errors.message.message}</p>
        )}
      </div>

      {/* Privacy + Turnstile + Submit */}
      <div className="mt-5 space-y-4">
        <label className="flex items-start gap-2">
          <input
            type="checkbox"
            {...register("agreePrivacy")}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-[#f18336] focus:ring-[#f18336]"
          />
          <span className="text-[13px] text-[#46494a]">
            I agree to the{" "}
            <a href="/privacy-policy" className="text-[#f18336] hover:underline">
              Privacy Policy
            </a>{" "}
            and consent to YIMU processing my data.
          </span>
        </label>
        {errors.agreePrivacy && (
          <p className="text-[12px] text-red-500">{errors.agreePrivacy.message}</p>
        )}

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Turnstile
            sitekey={turnstileSiteKey}
            onVerify={(token) => setTurnstileToken(token)}
            theme="light"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center justify-center rounded-full bg-[#f18336] px-8 py-3 text-[15px] font-semibold text-white transition-all hover:bg-[#e07528] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "sending" ? (
              <>
                <svg className="mr-2 h-4 w-4 animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Sending...
              </>
            ) : (
              "Send Inquiry"
            )}
          </button>
        </div>
      </div>

      {status === "error" && (
        <div className="mt-4 rounded-lg bg-red-50 p-3 text-[14px] text-red-600">
          Failed to send. Please email us directly at{" "}
          <a href="mailto:yangjiying5089@gmail.com" className="font-semibold underline">
            yangjiying5089@gmail.com
          </a>
        </div>
      )}
    </form>
  );
}
