"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { brandName, product } from "@/data/product";
import { formatCurrency } from "@/lib/currency";

type FormState = {
  customerName: string;
  phoneNumber: string;
  email: string;
  exactLocation: string;
};

type ErrorState = Partial<Record<keyof FormState | "submission", string>>;
type ApiErrorResponse = {
  error?: string;
  orderId?: string;
  fieldErrors?: Partial<Record<keyof FormState, string>>;
};

export function CheckoutClient() {
  const router = useRouter();
  const params = useSearchParams();
  const [form, setForm] = useState<FormState>({
    customerName: "",
    phoneNumber: "",
    email: "",
    exactLocation: ""
  });
  const [errors, setErrors] = useState<ErrorState>({});
  const [submitting, setSubmitting] = useState(false);
  const [alertMessages, setAlertMessages] = useState<string[]>([]);

  const baseOrder = useMemo(() => {
    const packageSize = Number(params.get("packageSize") ?? 1);
    const packageCountFromParams = Number(params.get("packageCount") ?? 1);
    const quantityFromParams = Number(params.get("quantity") ?? product.packages[0].quantity);
    const packageCount =
      packageCountFromParams > 0 ? packageCountFromParams : Math.max(1, Math.round(quantityFromParams / packageSize));
    const pricePerPiece = Number(params.get("pricePerPiece") ?? product.packages[0].price);

    return {
      productName: params.get("productName") ?? product.displayName,
      packageLabel: params.get("packageLabel") ?? product.packages[0].label,
      packageSize,
      packageCount,
      quantity: packageSize * packageCount,
      pricePerPiece,
      totalPrice: packageSize * packageCount * pricePerPiece
    };
  }, [params]);

  const [packageCount, setPackageCount] = useState(baseOrder.packageCount);

  const order = useMemo(() => {
    const nextPackageCount = Math.max(1, packageCount);
    const quantity = baseOrder.packageSize * nextPackageCount;
    const totalPrice = quantity * baseOrder.pricePerPiece;

    return {
      ...baseOrder,
      packageCount: nextPackageCount,
      quantity,
      totalPrice
    };
  }, [baseOrder, packageCount]);

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined, submission: undefined }));
  }

  function showAlert(messages: string | string[]) {
    const normalizedMessages = Array.isArray(messages) ? messages.filter(Boolean) : [messages].filter(Boolean);
    setAlertMessages(normalizedMessages);
  }

  function validate() {
    const nextErrors: ErrorState = {};
    if (!form.customerName.trim()) nextErrors.customerName = "Full name is required";
    if (!form.phoneNumber.trim()) nextErrors.phoneNumber = "Phone number is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address";
    }
    if (!form.exactLocation.trim()) nextErrors.exactLocation = "Location is required";
    return nextErrors;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    let alreadyAlerted = false;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const allErrors = Object.values(nextErrors).filter((value): value is string => Boolean(value));
      if (allErrors.length > 0) {
        showAlert(allErrors);
        alreadyAlerted = true;
      }
      return;
    }

    setSubmitting(true);
    setErrors({});
    setAlertMessages([]);

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...form,
          productName: order.productName,
          packageLabel: `${order.packageLabel} x ${order.packageCount}`,
          quantity: order.quantity,
          pricePerPiece: order.pricePerPiece,
          totalPrice: order.totalPrice
        })
      });

      const data = (await response.json()) as ApiErrorResponse;
      if (!response.ok) {
        if (data.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
          setErrors((current) => ({
            ...current,
            ...data.fieldErrors
          }));
          const allErrors = Object.values(data.fieldErrors).filter((value): value is string => Boolean(value));
          showAlert(allErrors.length > 0 ? allErrors : data.error ?? "Please complete all required fields correctly.");
          alreadyAlerted = true;
          return;
        }

        showAlert(data.error ?? "Order submission failed. Please try again.");
        alreadyAlerted = true;
        throw new Error(data.error ?? "Order submission failed. Please try again.");
      }

      const search = new URLSearchParams({
        orderId: data.orderId ?? "",
        productName: order.productName,
        quantity: String(order.quantity),
        totalPrice: String(order.totalPrice)
      });
      router.push(`/thank-you?${search.toString()}`);
    } catch (error) {
      setErrors({
        submission: error instanceof Error ? error.message : "Order submission failed. Please try again."
      });
      if (!alreadyAlerted && error instanceof Error) {
        showAlert(error.message);
      } else if (!alreadyAlerted) {
        showAlert("Order submission failed. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container-shell py-8 sm:py-10">
      {alertMessages.length > 0 ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/18 px-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md rounded-[26px] border border-emerald-200 bg-white p-6 shadow-[0_30px_80px_rgba(8,69,35,0.18)]">
            <div className="space-y-3">
              {alertMessages.map((message) => (
                <div
                  key={message}
                  className="rounded-[18px] border border-rose-100 bg-rose-50 px-4 py-3 text-sm leading-7 text-rose-700"
                >
                  {message}
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-center">
              <button className="cta-primary min-w-[130px]" onClick={() => setAlertMessages([])} type="button">
                Okay
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.28em] text-emerald-700">{brandName}</div>
          <h1 className="mt-3 text-4xl font-bold tracking-[-0.04em] text-emerald-950">Secure COD Checkout</h1>
        </div>
        <Link className="cta-secondary hidden sm:inline-flex" href="/">
          Back to Home
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <aside className="glass-panel rounded-[32px] p-6 lg:p-8">
          <div className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-700">Order Summary</div>
          <h2 className="mt-3 text-3xl font-bold text-emerald-950">{order.productName}</h2>
          <p className="mt-2 text-sm leading-7 text-emerald-900/70">{order.packageLabel}</p>

          <div className="mt-6 space-y-4 rounded-[24px] border border-emerald-950/10 bg-white/85 p-5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-emerald-900/70">Order quantity</span>
              <QuantityStepper value={order.packageCount} onChange={setPackageCount} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-emerald-900/70">Total pieces</span>
              <span className="font-semibold text-emerald-950">{order.quantity}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-emerald-900/70">Price Per Piece</span>
              <span className="font-semibold text-emerald-950">{formatCurrency(order.pricePerPiece)}</span>
            </div>
            <div className="flex items-center justify-between border-t border-emerald-950/8 pt-4">
              <span className="font-semibold text-emerald-900">Total Price</span>
              <span className="text-2xl font-bold text-emerald-950">{formatCurrency(order.totalPrice)}</span>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {product.trustPoints.map((point) => (
              <div key={point} className="rounded-[20px] bg-emerald-50 px-4 py-4 text-sm font-semibold text-emerald-900">
                {point}
              </div>
            ))}
          </div>
        </aside>

        <section className="glass-panel rounded-[32px] p-6 lg:p-8">
          <div className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-700">Customer Information</div>
          <h2 className="mt-3 text-3xl font-bold text-emerald-950">Complete your order</h2>
          <p className="mt-3 text-base leading-8 text-emerald-900/72">
            Fill in your details below. You can also increase or decrease the order quantity here and the total price will
            update automatically.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <Field
              error={errors.customerName}
              label="Full Name"
              name="customerName"
              onChange={(value) => setField("customerName", value)}
              placeholder="Enter your full name"
              value={form.customerName}
            />
            <Field
              error={errors.phoneNumber}
              label="Phone Number"
              name="phoneNumber"
              onChange={(value) => setField("phoneNumber", value)}
              placeholder="Enter your phone number"
              value={form.phoneNumber}
            />
            <Field
              error={errors.email}
              label="Email Address"
              name="email"
              onChange={(value) => setField("email", value)}
              placeholder="Enter your email address"
              type="email"
              value={form.email}
            />
            <Field
              error={errors.exactLocation}
              label="Exact Location"
              name="exactLocation"
              onChange={(value) => setField("exactLocation", value)}
              placeholder="Kindly share your exact location"
              value={form.exactLocation}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <ReadonlyField label="Product Name" value={order.productName} />
              <ReadonlyField
                label="Order Quantity"
                value={
                  order.packageCount === 1 ? `${order.packageCount} offer` : `${order.packageCount} offers`
                }
              />
              <ReadonlyField label="Total Pieces" value={String(order.quantity)} />
              <ReadonlyField label="Price Per Piece" value={formatCurrency(order.pricePerPiece)} />
              <ReadonlyField label="Total Price" value={formatCurrency(order.totalPrice)} />
              <ReadonlyField label="Selected Offer" value={order.packageLabel} />
            </div>

            {errors.submission ? (
              <div className="rounded-[18px] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {errors.submission}
              </div>
            ) : null}

            <button className="cta-primary w-full disabled:cursor-not-allowed disabled:opacity-70" disabled={submitting} type="submit">
              {submitting ? "Submitting Order..." : "Order Now"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  error,
  type = "text"
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  error?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-emerald-900">{label}</span>
      <input
        className="w-full rounded-[18px] border border-emerald-950/10 bg-white/90 px-4 py-3 text-emerald-950 outline-none transition focus:border-emerald-600"
        name={name}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        type={type}
        value={value}
      />
      {error ? <span className="mt-2 block text-sm text-rose-600">{error}</span> : null}
    </label>
  );
}

function ReadonlyField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[20px] border border-emerald-950/8 bg-emerald-50 px-4 py-4">
      <div className="text-sm text-emerald-900/70">{label}</div>
      <div className="mt-1 font-semibold text-emerald-950">{value}</div>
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
        onClick={() => onChange(Math.max(1, value - 1))}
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
