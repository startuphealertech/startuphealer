import Image, { type ImageProps } from "next/image";

// Hosts configured in next.config.ts → images.remotePatterns (optimised by Next.js).
const OPTIMISED_HOSTS = ["images.unsplash.com"];

const canOptimise = (src: string) => {
  if (src.startsWith("/")) return true;
  try {
    return OPTIMISED_HOSTS.includes(new URL(src).hostname);
  } catch {
    return false;
  }
};

/** next/image for admin-managed image URLs: local files and allowed hosts are optimised, any other https URL is shown as-is. */
export default function ContentImage({ alt, ...props }: ImageProps & { src: string }) {
  return <Image alt={alt} {...props} unoptimized={props.unoptimized ?? !canOptimise(props.src)} />;
}
