"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type SafeImageProps = ImageProps & {
  fallbackSrc?: ImageProps["src"];
};

export default function SafeImage({
  src,
  alt,
  fallbackSrc = "/logo.png",
  onError,
  unoptimized,
  ...props
}: SafeImageProps) {
  const [failedSource, setFailedSource] = useState<ImageProps["src"] | null>(
    null,
  );
  const hasFailed = failedSource === src;
  const displayedSrc = hasFailed ? fallbackSrc : src;
  const isRemote =
    typeof displayedSrc === "string" && /^https?:\/\//i.test(displayedSrc);

  return (
    <Image
      {...props}
      src={displayedSrc}
      alt={hasFailed ? "" : alt}
      unoptimized={unoptimized ?? isRemote}
      onError={(event) => {
        if (!hasFailed && src !== fallbackSrc) {
          setFailedSource(src);
        }
        onError?.(event);
      }}
    />
  );
}
