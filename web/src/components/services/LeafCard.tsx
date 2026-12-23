/**
 * Service container on /services: a card whose background is the service's own leaf image
 * (public/images/leaves/<service slug>.svg, ~6 KB each), with two large rounded corners and two narrow ones; the
 * whole service (title, description, "How we help", "Best for", buttons) is written on it.
 * Styles: `.leaf-card` in components/site/site.css. Only the nine /services offer cards use this.
 *
 * - `mirror`: swaps which corners are rounded (and flips the image), so neighbouring cards face each other.
 */
export const leafImage = (slug: string) => `/images/leaves/${slug}.svg`;

export default function LeafCard({
  as: Tag = "article",
  image,
  mirror = false,
  className = "",
  style,
  children,
  ...rest
}: {
  as?: "article" | "div";
  /** Background leaf image URL, usually leafImage(service slug). */
  image: string;
  mirror?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "className" | "children" | "style">) {
  const cls = ["leaf-card", mirror && "leaf-m", className].filter(Boolean).join(" ");
  return (
    <Tag className={cls} style={{ ...style, "--leaf-img": `url("${image}")` } as React.CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}
