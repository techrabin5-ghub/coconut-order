import Link from "next/link";
import { brandName } from "@/data/product";
import { formatCurrency } from "@/lib/currency";

export default async function ThankYouPage({
  searchParams
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const productName = asString(params.productName) ?? "Fresh Natural Coconut";
  const quantity = Number(asString(params.quantity) ?? 1);
  const totalPrice = Number(asString(params.totalPrice) ?? 0);
  const orderId = asString(params.orderId);

  return (
    <main className="container-shell py-10">
      <div className="mx-auto max-w-3xl glass-panel rounded-[36px] p-7 text-center lg:p-10">
        <div className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
          {brandName}
        </div>
        <h1 className="mt-6 text-[clamp(2.4rem,4vw,4rem)] font-bold tracking-[-0.05em] text-emerald-950">
          Thank you for your order!
        </h1>
        <p className="mt-4 text-lg leading-8 text-emerald-900/75">
          Our sales representative will call you soon to confirm your order.
        </p>

        <div className="mt-8 rounded-[28px] border border-emerald-950/8 bg-white/90 p-6 text-left">
          {orderId ? (
            <div className="mb-4 rounded-[18px] bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
              Order ID: {orderId}
            </div>
          ) : null}
          <div className="grid gap-4 sm:grid-cols-2">
            <SummaryRow label="Product ordered" value={productName} />
            <SummaryRow label="Quantity" value={String(quantity)} />
            <SummaryRow label="Total price" value={formatCurrency(totalPrice)} />
            <SummaryRow label="Payment method" value="Cash On Delivery" />
          </div>
        </div>

        <div className="mt-8">
          <Link className="cta-primary" href="/">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[20px] border border-emerald-950/8 bg-emerald-50 px-4 py-4">
      <div className="text-sm text-emerald-900/70">{label}</div>
      <div className="mt-1 font-semibold text-emerald-950">{value}</div>
    </div>
  );
}

function asString(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
