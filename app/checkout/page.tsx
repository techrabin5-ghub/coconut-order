import { Suspense } from "react";
import { CheckoutClient } from "@/components/checkout-client";

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="container-shell py-20">Loading checkout...</div>}>
      <CheckoutClient />
    </Suspense>
  );
}
