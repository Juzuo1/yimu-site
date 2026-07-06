interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionTitleProps) {
  return (
    <div
      className={`mb-12 ${align === "center" ? "text-center" : "text-left"} ${className}`}
    >
      <h2 className="font-heading text-[28px] font-bold text-[#141617] md:text-[36px] lg:text-[42px]">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-[16px] leading-relaxed text-[#46494a]">
          {subtitle}
        </p>
      )}
      <div
        className={`mt-4 h-[3px] w-[60px] rounded-full bg-[#f18336] ${align === "center" ? "mx-auto" : ""}`}
      />
    </div>
  );
}
