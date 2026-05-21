"use client";

import Image from "next/image";
import { useState } from "react";
import { product } from "@/data/product";

export function ImageGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = product.galleryImages[activeIndex];

  return (
    <div className="glass-panel rounded-[32px] p-5 lg:p-7">
      <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#eefbe7_0%,#fff8df_100%)] p-6">
        <div className="absolute -left-10 top-8 h-24 w-24 rounded-full bg-emerald-300/20 blur-2xl" />
        <div className="absolute -right-10 bottom-8 h-28 w-28 rounded-full bg-amber-200/50 blur-2xl" />
        <div className="relative aspect-[4/4]">
          <Image alt={activeImage.alt} className="object-contain drop-shadow-2xl" fill priority src={activeImage.src} />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-3">
        {product.galleryImages.map((image, index) => (
          <button
            key={`${image.src}-${index}`}
            className={`relative overflow-hidden rounded-[18px] border p-2 transition ${
              index === activeIndex ? "border-emerald-600 bg-emerald-50" : "border-emerald-950/10 bg-white/80"
            }`}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <div className="relative aspect-square">
              <Image alt={image.alt} className="object-contain" fill src={image.src} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
