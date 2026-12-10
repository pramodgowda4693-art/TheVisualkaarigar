import type { ComponentPropsWithoutRef } from "react";
import variants from "@/lib/generated-photo-variants.json";

const sources: Record<string, { width: number; height: number; avif: string; webp: string }> = variants;

type Props = ComponentPropsWithoutRef<"img"> & {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  fill?: boolean;
};

export function ResponsivePhoto({ src, alt, sizes, priority, fill, width, height, style, loading, ...props }: Props) {
  const asset = sources[src];
  return (
    <picture>
      {asset?.avif && <source type="image/avif" srcSet={asset.avif} sizes={sizes} />}
      {asset?.webp && <source type="image/webp" srcSet={asset.webp} sizes={sizes} />}
      {/* The static export serves pre-encoded, width-specific files from public/. */}
      <img {...props} src={src} alt={alt} sizes={asset ? sizes : undefined}
        width={asset?.width ?? width} height={asset?.height ?? height}
        loading={priority ? "eager" : loading ?? "lazy"} fetchPriority={priority ? "high" : props.fetchPriority}
        decoding={priority ? "auto" : "async"}
        style={fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } : style} />
    </picture>
  );
}
