interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-2 ${alignClass} mb-8 font-game`}>
      <span className="text-xs font-mono font-bold uppercase tracking-widest text-red-400">
        // {label}
      </span>
      <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
      {description && (
        <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
