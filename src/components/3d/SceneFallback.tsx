import { getImageProps } from "next/image";

/** A still of the same studio scene. It paints first, and stays if the 3D version cannot or should not run. */
export function SceneFallback() {
  const common = { alt: "Deep blue concept car in a bright studio", sizes: "100vw", quality: 85, loading: "eager", fetchPriority: "high" } as const;
  const wide = getImageProps({ ...common, src: "/images/hero/studio-light-wide.jpg", width: 2400, height: 1350 }).props;
  const tall = getImageProps({ ...common, src: "/images/hero/studio-light-tall.jpg", width: 1170, height: 2532 }).props;

  return (
    <picture>
      <source media="(orientation: portrait)" srcSet={tall.srcSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is included in the spread props */}
      <img {...wide} className="absolute inset-0 size-full object-cover" />
    </picture>
  );
}
