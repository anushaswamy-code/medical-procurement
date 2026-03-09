
import React, { useState } from "react";

type GeminiImageProps = {
  src?: string;
  alt?: string;
  variant?: "default" | "ui";
  fill?: boolean;
  className?: string;
};

export default function GeminiImage({
  src,
  alt = "",
  variant = "default",
  fill = false,
  className = "",
}: GeminiImageProps) {
  const [broken, setBroken] = useState(false);

  const frameClassName = [
    "gem-img-frame",
    variant === "ui" ? "is-ui" : "",
    fill ? "is-full" : "",
    broken ? "is-broken" : "",
    className,
  ].join(" ");

  return (
    <div className={frameClassName}>
      {src && !broken && (
        <img
          src={src}
          alt={alt}
          onError={() => setBroken(true)}
          loading="lazy"
        />
      )}
    </div>
  );
}
