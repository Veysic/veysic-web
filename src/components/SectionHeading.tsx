type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const alignClasses =
    align === "center" ? "mx-auto items-center text-center" : "items-start text-left";

  return (
    <div className={`flex max-w-2xl flex-col ${alignClasses} ${className}`}>
      <p className="text-sm font-semibold uppercase tracking-wider text-gold-500">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold text-cream-100 sm:text-4xl">{title}</h2>
      <span className="mt-4 h-px w-14 bg-gold-500" />
      {description && (
        <p className="mt-4 text-muted leading-relaxed">{description}</p>
      )}
    </div>
  );
}
