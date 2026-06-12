"use client";

interface GradientButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export default function GradientButton({ label, href, onClick, className = "" }: GradientButtonProps) {
  const base =
    "inline-block font-medium text-white rounded-[8px] transition-transform duration-200 select-none";
  const hoverStyle = "hover:scale-[1.03]";

  const inner = (
    <span
      className={`${base} ${hoverStyle} ${className}`}
      style={{
        background: "linear-gradient(to right, #A02192, #1B1CC6, #239482)",
        padding: "12px 28px",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 0 24px rgba(160,33,146,0.4)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      {label}
    </span>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="inline-block bg-transparent border-0 p-0">
      {inner}
    </button>
  );
}
