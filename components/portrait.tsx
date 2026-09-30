"use client";

import Image from "next/image";
import { useState } from "react";

export function Portrait({ alt }: { alt: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-panel">
      <div className="absolute inset-0 flex items-end p-6">
        <span className="font-display text-7xl leading-none tracking-tight text-bone/90">
          NA
        </span>
      </div>
      {failed ? null : (
        <Image
          src="/pp.jpeg"
          alt={alt}
          fill
          priority
          unoptimized
          sizes="(max-width: 768px) 90vw, 420px"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
