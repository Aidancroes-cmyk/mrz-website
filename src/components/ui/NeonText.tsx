import { ReactNode, ElementType } from "react";

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "p" | "span";

const sizeMap: Record<string, string> = {
  "7xl": "text-7xl",
  "6xl": "text-6xl",
  "5xl": "text-5xl",
  "4xl": "text-4xl",
  "3xl": "text-3xl",
  "2xl": "text-2xl",
  xl: "text-xl",
  lg: "text-lg",
  base: "text-base",
};

interface NeonTextProps {
  as?: HeadingTag;
  size?: keyof typeof sizeMap | string;
  gradient?: boolean;
  className?: string;
  children: ReactNode;
}

export default function NeonText({
  as = "h2",
  size = "4xl",
  gradient = false,
  className = "",
  children,
}: NeonTextProps) {
  const Tag = as as ElementType;
  const sizeClass = sizeMap[size] ?? size;

  if (gradient) {
    return (
      <Tag
        className={`font-bold ${sizeClass} ${className}`}
        style={{
          background: "linear-gradient(to right, #A02192, #1B1CC6, #239482)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        {children}
      </Tag>
    );
  }

  return (
    <Tag
      className={`font-bold ${sizeClass} text-silver ${className}`}
      style={{ textShadow: "0 0 30px rgba(160,33,146,0.6)" }}
    >
      {children}
    </Tag>
  );
}
