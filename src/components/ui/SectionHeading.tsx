interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  as: Tag = "h2",
}: SectionHeadingProps) {
  const isLight = tone === "light";
  const isCenter = align === "center";

  return (
    <div className={isCenter ? "max-w-2xl mx-auto text-center" : "max-w-2xl"}>
      <div
        className={`flex items-center gap-3 ${isCenter ? "justify-center" : ""}`}
      >
        <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A6854D]">
          {eyebrow}
        </p>
        {isCenter && (
          <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
        )}
      </div>
      <Tag
        className={`mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal leading-[1.15] tracking-[-0.015em] ${
          isLight ? "text-[#F8F7F3]" : "text-[#101D35]"
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={`mt-5 text-base leading-[1.7] ${
            isLight ? "text-[#F8F7F3]/75" : "text-[#5A5F66]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
