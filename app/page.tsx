import Image from "next/image";
import Link from "next/link";
import { FAQList } from "@/components/faq-list";
import { ImageGallery } from "@/components/image-gallery";
import { PackageSelector } from "@/components/package-selector";
import { brandName, product } from "@/data/product";
import { formatCurrency } from "@/lib/currency";

export default function HomePage() {
  const introPackage = product.packages[0];
  const defaultCheckoutHref = `/checkout?${new URLSearchParams({
    productName: product.displayName,
    packageLabel: introPackage.label,
    packageSize: String(introPackage.quantity),
    packageCount: "1",
    quantity: String(introPackage.quantity),
    pricePerPiece: String(Math.round(introPackage.price / introPackage.quantity)),
    totalPrice: String(introPackage.price)
  }).toString()}`;

  return (
    <main className="pb-20 sm:pb-24">
      <section className="container-shell pt-6 sm:pt-8 lg:pt-10">
        <div className="glass-panel rounded-[34px] px-6 py-6 sm:px-8 lg:px-10 lg:py-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.28em] text-emerald-700">{brandName}</div>
              <div className="mt-2 text-sm text-emerald-950/70">Fresh coconut with tropical quality and COD convenience</div>
            </div>
            <Link className="cta-secondary hidden sm:inline-flex" href={defaultCheckoutHref}>
              Order Now
            </Link>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <div className="max-w-2xl">
              <div className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-800">
                Cash On Delivery Available
              </div>
              <h1 className="mt-6 text-[clamp(2.6rem,5vw,5.3rem)] font-bold leading-[0.95] tracking-[-0.05em] text-emerald-950">
                {product.displayName}
              </h1>
              <p className="mt-5 max-w-xl text-xl leading-8 text-emerald-950/80">{product.headline}</p>
              <p className="mt-4 max-w-xl text-base leading-8 text-emerald-900/72">{product.shortDescription}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link className="cta-primary" href={defaultCheckoutHref}>
                  Purchase Now
                </Link>
                <Link className="cta-secondary" href="#showcase">
                  View Offer
                </Link>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {product.trustPoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-[22px] border border-emerald-950/10 bg-white/80 px-4 py-4 text-sm font-semibold text-emerald-900"
                  >
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-8 top-6 h-36 w-36 rounded-full bg-emerald-300/25 blur-3xl" />
              <div className="absolute right-4 top-20 h-32 w-32 rounded-full bg-amber-200/50 blur-3xl" />
              <div className="glass-panel relative overflow-hidden rounded-[36px] bg-[linear-gradient(160deg,rgba(255,255,255,0.95),rgba(233,250,234,0.92))] p-6">
                <div className="rounded-[28px] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.98),rgba(228,248,228,0.94))] p-6">
                  <div className="relative aspect-square">
                    <Image
                      alt="Fresh coconut hero image"
                      className="object-contain drop-shadow-[0_30px_40px_rgba(69,43,10,0.25)]"
                      fill
                      priority
                      src={product.heroImage}
                    />
                  </div>
                </div>
                <div className="mt-5 rounded-[24px] border border-emerald-950/8 bg-white/80 p-5">
                  <div className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">Today&apos;s Offer</div>
                  <div className="mt-3 flex items-end gap-3">
                    <span className="text-4xl font-bold text-emerald-950">{formatCurrency(introPackage.price)}</span>
                    <span className="pb-1 text-lg text-emerald-950/45 line-through">
                      {introPackage.originalPrice ? formatCurrency(introPackage.originalPrice) : ""}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-emerald-900/70">
                    Farm-fresh quality for family use, puja, cooking, and bulk daily needs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell pt-14 sm:pt-16 lg:pt-20" id="showcase">
        <div className="mb-8 text-center lg:mb-10">
          <div className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-700">Product Showcase</div>
          <h2 className="section-title mt-4">Fresh visual presentation on the left, fast buying decision on the right.</h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          <ImageGallery />

          <div className="space-y-6" id="order-section">
            <div className="glass-panel rounded-[30px] p-6 lg:p-8">
              <div className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-700">Why buyers choose it</div>
              <h3 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-emerald-950">{product.displayName}</h3>
              <p className="mt-4 text-base leading-8 text-emerald-900/72">{product.description}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {product.benefits.slice(0, 6).map((benefit) => (
                  <li
                    key={benefit}
                    className="rounded-[22px] border border-emerald-950/8 bg-white/82 px-4 py-4 text-sm leading-7 text-emerald-950"
                  >
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            <PackageSelector />
          </div>
        </div>
      </section>

      <section className="container-shell pt-14 sm:pt-16 lg:pt-20">
        <div className="glass-panel rounded-[34px] p-7 lg:p-10">
          <div className="mb-8 text-center">
            <div className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-700">Benefits</div>
            <h2 className="section-title mt-4">Why This Coconut Is Worth Ordering Today</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {product.benefits.map((benefit, index) => (
              <div
                key={benefit}
                className="flex flex-col items-center rounded-[26px] bg-white/88 p-5 text-center shadow-[0_14px_40px_rgba(8,69,35,0.06)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-[linear-gradient(180deg,#d9f8e6_0%,#baf0d4_100%)] text-lg font-bold text-emerald-700 shadow-[0_10px_24px_rgba(15,139,76,0.12)]">
                  {index + 1}
                </div>
                <p className="mt-4 text-base leading-8 text-emerald-950/80">{benefit}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link className="cta-primary" href={defaultCheckoutHref}>
              Order Now
            </Link>
          </div>
        </div>
      </section>

      <section className="container-shell pt-14 sm:pt-16 lg:pt-20">
        <div className="mb-8 text-center lg:mb-10">
          <div className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-700">Testimonials</div>
          <h2 className="section-title mt-4">Trust built from fresh quality, repeat orders, and satisfied customers.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {product.testimonials.map((testimonial) => (
            <div key={testimonial.author} className="glass-panel rounded-[30px] p-6">
              <div className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">5 / 5 Rating</div>
              <p className="mt-4 text-base leading-8 text-emerald-950/82">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="mt-4 text-sm font-semibold text-emerald-800">{testimonial.author}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-shell pt-14 sm:pt-16 lg:pt-20">
        <div className="mb-8 text-center lg:mb-10">
          <div className="text-sm font-bold uppercase tracking-[0.28em] text-emerald-700">FAQ</div>
          <h2 className="section-title mt-4">Questions people ask before they place their coconut order.</h2>
        </div>
        <FAQList />
      </section>

      <section className="container-shell pt-14 sm:pt-16 lg:pt-20">
        <div className="glass-panel overflow-hidden rounded-[38px]">
          <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="bg-[linear-gradient(135deg,#0f8b4c_0%,#0b6637_100%)] px-7 py-10 text-white lg:px-10 lg:py-12">
              <h2 className="text-[clamp(2rem,3vw,3.4rem)] font-bold leading-[1.02] tracking-[-0.04em]">
                Fresh taste. Fair price. Simple cash on delivery ordering.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-emerald-50/90">
                Place your order now and our sales representative will call you soon to confirm everything.
              </p>
            </div>
            <div className="flex items-center bg-white/92 px-7 py-10 lg:px-10 lg:py-12">
              <div className="flex w-full justify-center">
                <Link className="cta-primary w-full max-w-[560px]" href={defaultCheckoutHref}>
                  Order Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
