import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "white";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300";

  const variants = {
    primary:
      "bg-[#f18336] text-white hover:bg-[#e07528] hover:shadow-lg hover:shadow-[#f18336]/25",
    outline:
      "border-2 border-[#f18336] text-[#f18336] hover:bg-[#f18336] hover:text-white",
    white:
      "bg-white text-[#141617] hover:bg-gray-100 hover:shadow-lg",
  };

  const sizes = {
    sm: "px-5 py-2 text-[14px]",
    md: "px-7 py-3 text-[15px]",
    lg: "px-9 py-3.5 text-[16px]",
  };

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
