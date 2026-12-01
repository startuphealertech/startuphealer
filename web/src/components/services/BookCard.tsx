import Link from "next/link";
import BookCover, { type CoverProps } from "./BookCover";

// Clickable book card: the cover swings open on hover (rotateY) to reveal the page behind it.
export default function BookCard({ href, description, ...cover }: CoverProps & { href: string; description: string }) {
  return (
    <Link
      href={href}
      className="group relative block h-full w-full cursor-pointer pb-2 [perspective:1500px] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0CABC8]"
    >
      {/* Page behind the cover */}
      <div className="absolute left-0 top-0 z-[1] h-52 w-full scale-95 rounded-sm border border-gray-200 bg-white p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:h-80">
        <p className="text-justify text-[10px] leading-relaxed text-gray-500 md:text-xs">{description}</p>
      </div>
      <div className="relative z-10 mb-4 h-52 w-full shadow-md drop-shadow-lg transition-transform duration-[800ms] ease-[cubic-bezier(.68,-.55,.265,1.55)] [transform-origin:left] [transform-style:preserve-3d] [transform:rotateY(0)_rotateX(5deg)] group-hover:[transform:rotateY(-30deg)_rotateX(0)] group-focus-visible:[transform:rotateY(-30deg)_rotateX(0)] md:h-80">
        <BookCover {...cover} className="h-full w-full" />
      </div>
    </Link>
  );
}
