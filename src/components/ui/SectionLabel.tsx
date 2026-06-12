interface SectionLabelProps {
  text: string;
  gradient?: boolean;
  className?: string;
}

export default function SectionLabel({ text, gradient = false, className = "" }: SectionLabelProps) {
  return (
    <div className={`inline-flex flex-col gap-[6px] ${className}`}>
      <span
        className="font-medium tracking-[0.1em] uppercase text-magenta"
        style={{ fontSize: "11px" }}
      >
        {text}
      </span>
      {gradient && (
        <span
          className="block h-[2px] w-full rounded-full"
          style={{ background: "linear-gradient(to right, #A02192, #1B1CC6, #239482)" }}
        />
      )}
    </div>
  );
}
