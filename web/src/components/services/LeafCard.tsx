/**
 * Leaf-shaped service container (StartupHealer logo leaf) whose background is the service's own leaf image
 * (public/images/leaves/<service slug>.svg) with a soft green overlay; the whole service (title, description,
 * "How we help", "Best for", buttons) is written on the leaf in light text. Two opposite corners sweep in large
 * curves, the other two narrow to the leaf tip (top) and the stem end (bottom), with a short stem.
 * Styles: `.leaf-card` in components/site/site.css.
 *
 * - `mirror`: flips the leaf and its image (tip top-left, stem bottom-right), so neighbouring leaves face each other.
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
      <span className="leaf-stem" aria-hidden="true" />
    </Tag>
  );
}
