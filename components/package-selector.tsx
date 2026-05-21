"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { formatCurrency } from "@/lib/currency";
import { defaultPackageId, product } from "@/data/product";

export function PackageSelector() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState(defaultPackageId);
  const [bundleCount, setBundleCount] = useState(1);
  const selectedPackage = useMemo(
    () => product.packages.find((item) => item.id === selectedId) ?? product.packages[0],
    [selectedId]
  );

  const pricePerPiece = Math.round(selectedPackage.price / selectedPackage.quantity);
  const totalQuantity = selectedPackage.quantity * bundleCount;
  const totalPrice = selectedPackage.price * bundleCount;

  function updateBundleCount(nextCount: number) {
    setBundleCount(Math.max(1, nextCount));
  }

  function handlePackageChange(nextId: string) {
    setSelectedId(nextId);
    setBundleCount(1);
  }

  function goToCheckout() {
    const search = new URLSearchParams({
      productName: product.displayName,
      packageLabel: selectedPackage.label,
      packageSize: String(selectedPackage.quantity),
      packageCount: String(bundleCount),
      quantity: String(totalQuantity),
      pricePerPiece: String(pricePerPiece),
      totalPrice: String(totalPrice)
    });

    router.push(`/checkout?${search.toString()}`);
  }

  return (
    <div className="glass-panel rounded-[30px] p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-3">
          {product.packages.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                className={`rounded-[22px] border px-4 py-4 text-left transition ${
                  active
                    ? "border-emerald-600 bg-emerald-50 shadow-[0_12px_30px_rgba(15,139,76,0.12)]"
                    : "border-emerald-950/8 bg-white/80"
                }`}
                onClick={() => handlePackageChange(item.id)}
                type="button"
              >
                <div className="text-sm font-semibold text-emerald-900">{item.label}</div>
                <div className="mt-2 text-2xl font-bold text-emerald-950">{formatCurrency(item.price)}</div>
                {item.originalPrice ? (
                  <div className="text-sm text-emerald-900/60 line-through">
                    {formatCurrency(item.originalPrice)}
                  </div>
                ) : null}
                {item.badge ? (
                  <div className="mt-2 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                    {item.badge}
                  </div>
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 justify-end">
          <button
            className="inline-flex h-[64px] min-w-[168px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#0f8b4c_0%,#11b35d_100%)] px-8 text-[16px] font-bold text-white shadow-[0_18px_40px_rgba(15,139,76,0.28)] transition hover:-translate-y-[1px]"
            onClick={goToCheckout}
            type="button"
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
}

function QuantityStepper({
  value,
  onChange
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="inline-flex items-center rounded-full border border-emerald-950/10 bg-emerald-50 p-1">
      <button
        aria-label="Decrease quantity"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-bold text-emerald-900 transition hover:bg-emerald-100"
        onClick={() => onChange(value - 1)}
        type="button"
      >
        -
      </button>
      <span className="min-w-10 px-3 text-center text-base font-bold text-emerald-950">{value}</span>
      <button
        aria-label="Increase quantity"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-bold text-emerald-900 transition hover:bg-emerald-100"
        onClick={() => onChange(value + 1)}
        type="button"
      >
        +
      </button>
    </div>
  );
}
