export default function PartnerBanner() {
  return (
    <section className="bg-white py-14 md:py-18">
      <div className="mx-auto max-w-[1400px] px-4 text-center lg:px-8">
        <h3 className="mb-8 font-heading text-[22px] font-semibold text-[#141617] md:text-[28px]">
          Strategic Partners &amp; Certifications
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {[
            { name: "CE Certified", color: "#00539F" },
            { name: "RoHS Compliant", color: "#4CAF50" },
            { name: "UN38.3", color: "#FF9800" },
            { name: "IEC 62619", color: "#2196F3" },
            { name: "ISO 9001", color: "#607D8B" },
            { name: "MSDS", color: "#795548" },
          ].map((cert) => (
            <div key={cert.name} className="flex flex-col items-center gap-2">
              <div
                className="flex h-[80px] w-[120px] items-center justify-center rounded-lg border-2 font-heading text-[14px] font-bold transition-all hover:scale-105 hover:shadow-md md:h-[90px] md:w-[140px] md:text-[16px]"
                style={{ borderColor: cert.color, color: cert.color }}
              >
                {cert.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
