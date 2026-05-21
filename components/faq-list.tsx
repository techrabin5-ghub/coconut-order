"use client";

import { useState } from "react";
import { product } from "@/data/product";

export function FAQList() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {product.faqs.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question} className="glass-panel rounded-[24px] p-5">
            <button
              className="flex w-full items-center justify-between gap-4 text-left"
              onClick={() => setOpenIndex(open ? -1 : index)}
              type="button"
            >
              <span className="text-lg font-semibold text-emerald-950">{item.question}</span>
              <span className="text-2xl font-light text-emerald-700">{open ? "-" : "+"}</span>
            </button>
            {open ? <p className="mt-4 text-base leading-8 text-emerald-900/75">{item.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
