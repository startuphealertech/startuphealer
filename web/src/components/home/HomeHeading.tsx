// Section heading used by the Home page sections: small eyebrow title → navy heading → optional sub-heading / description.
export default function HomeHeading({
  eyebrow,
  heading,
  subheading,
  description,
  id,
  align = "center",
  className = "",
}: {
  eyebrow: string;
  heading: string;
  subheading?: string;
  description?: string;
  id?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-xl"} mb-10 sm:mb-12 ${className}`}>
      <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-600 sm:text-sm`}>
        <span className="h-0.5 w-6 rounded-full bg-emerald-500" aria-hidden />
        {eyebrow}
      </p>
      <h2 id={id} className="mt-3 text-3xl font-bold leading-tight text-navy-900 sm:text-4xl">
        {heading}
      </h2>
      {subheading && <p className="mt-3 text-lg font-semibold text-emerald-700 sm:text-xl">{subheading}</p>}
      {description && <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{description}</p>}
    </div>
  );
}
