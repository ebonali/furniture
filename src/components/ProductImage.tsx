"use client";

import React, { useState } from "react";

export default function ProductImage({ src, fallbackSrc, alt, className }: { src: string, fallbackSrc: string, alt: string, className?: string }) {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <img 
      src={imgSrc || fallbackSrc} 
      alt={alt}
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc);
        }
      }}
      className={className || "w-full h-full object-cover transition-transform duration-700 hover:scale-105"}
    />
  );
}
