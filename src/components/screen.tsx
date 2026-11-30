import { screens, type ScreenId } from "@/lib/screens";

/*
 * One real screen of the platform (lib/screens.ts), AVIF then WebP, two
 * widths. 3840 x 2160 at the source, so the box keeps 16:9 before it loads.
 */
export function Screen({
  id,
  sizes,
  eager = false,
  className = "",
}: {
  id: ScreenId;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const base = `/images/ecrans/${id}`;
  const set = (ext: string) => `${base}-1280.${ext} 1280w, ${base}-2400.${ext} 2400w`;
  return (
    <picture className={`screen ${className}`}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`${base}-1280.webp`}
        width={3840}
        height={2160}
        alt={screens[id].alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
