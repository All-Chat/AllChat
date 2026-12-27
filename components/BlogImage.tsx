/* eslint-disable @next/next/no-img-element */
import Image from "next/image";

/** The picture of a blog post. Our own ones are sent small and in the right size; a picture from another website stays as it is. */
export default function BlogImage({ src, alt, className, sizes, first = false }: { src: string; alt: string; className: string; sizes: string; first?: boolean }) {
  if (!src.startsWith("/")) return <img src={src} alt={alt} loading={first ? undefined : "lazy"} className={className} />;
  return <Image src={src} alt={alt} width={1200} height={630} sizes={sizes} loading={first ? "eager" : "lazy"} fetchPriority={first ? "high" : undefined} className={className} />;
}
