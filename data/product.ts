export type Testimonial = {
  quote: string;
  author: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type ProductPackage = {
  id: string;
  label: string;
  quantity: number;
  price: number;
  originalPrice?: number;
  badge?: string;
};

export const brandName = "COCO Fresh";
export const supportEmail = "techrabin5@gmail.com";
export const businessEmail = "techrabin5@gmail.com";

export const product = {
  name: "Coconut",
  displayName: "Fresh Natural Coconut",
  headline: "Premium fresh coconut delivered with tropical freshness and everyday value.",
  subheadline:
    "Hydrating, handpicked, and perfect for drinking, cooking, puja, home use, and bulk family orders.",
  shortDescription:
    "Enjoy farm-fresh coconuts selected for freshness, taste, and quality. Cash on delivery is available with a simple order process and fast delivery support.",
  description:
    "Our coconuts are carefully selected to provide fresh natural taste, rich nutrients, and dependable quality for families, worship, shops, hotels, and restaurants.",
  heroImage: "/images/coconut.png",
  galleryImages: [
    {
      src: "/images/coconut.png",
      alt: "Fresh coconut front showcase"
    },
    {
      src: "/images/coconut-2.png",
      alt: "Fresh coconut full shell close-up"
    },
    {
      src: "/images/coconut-3.png",
      alt: "Fresh coconut sliced pieces showcase"
    }
  ],
  trustPoints: [
    "Cash on Delivery available",
    "Fast delivery support",
    "Fresh stock handpicked daily",
    "Simple and secure order process"
  ],
  benefits: [
    "Keeps your body hydrated with natural electrolytes",
    "Supports better digestion with natural fiber",
    "Provides a refreshing natural energy boost",
    "Rich in potassium, magnesium, and antioxidants",
    "Useful for drinking, cooking, puja, and business supply",
    "Supports a healthy lifestyle with natural freshness"
  ] satisfies string[],
  packages: [
    {
      id: "single",
      label: "1 Piece",
      quantity: 1,
      price: 149,
      originalPrice: 399,
      badge: "Best Intro Offer"
    },
    {
      id: "combo",
      label: "3 Pieces Combo",
      quantity: 3,
      price: 399,
      originalPrice: 1197,
      badge: "Best Value"
    }
  ] satisfies ProductPackage[],
  testimonials: [
    {
      quote:
        "I ordered for my family and the coconuts were very fresh and tasty. Delivery was also fast. Highly recommended!",
      author: "Ramesh K., Kathmandu"
    },
    {
      quote:
        "I regularly buy coconuts for puja and home use. Quality is always good and fresh. Very satisfied.",
      author: "Sita M., Bhaktapur"
    },
    {
      quote:
        "The coconut water was very refreshing and the coconut inside was soft and delicious. Worth the price.",
      author: "Binod T., Lalitpur"
    },
    {
      quote:
        "I bought in bulk for my small shop. Fresh stock, fair price, and reliable service. Customers also liked the quality.",
      author: "Suresh P., Kathmandu"
    },
    {
      quote:
        "I started drinking coconut water regularly and wanted fresh quality coconut. Really happy with the product.",
      author: "Anusha R., Kirtipur"
    }
  ] satisfies Testimonial[],
  faqs: [
    {
      question: "How fresh are your coconuts?",
      answer:
        "We carefully select fresh coconuts to ensure good quality, freshness, and taste before delivery."
    },
    {
      question: "Do you offer home delivery?",
      answer:
        "Yes. We provide delivery service in selected areas. Please contact us to confirm delivery availability in your location."
    },
    {
      question: "Can I order coconuts in bulk?",
      answer:
        "Absolutely. We accept both small and bulk orders for homes, puja, hotels, restaurants, events, and shops."
    },
    {
      question: "Are your coconuts suitable for puja and religious use?",
      answer:
        "Yes, our coconuts are fresh and suitable for puja, religious ceremonies, festivals, and special occasions."
    },
    {
      question: "How do I place an order?",
      answer:
        "You can place an order by filling out the order form on this website. You can also contact us by phone or social channels if needed."
    },
    {
      question: "How long does delivery take?",
      answer:
        "Delivery time depends on your location. We try to deliver as quickly as possible after order confirmation."
    },
    {
      question: "How do I know the coconuts are good quality?",
      answer:
        "We handpick quality coconuts and check freshness before delivery to ensure customer satisfaction."
    }
  ] satisfies FAQItem[],
  reels: [] as string[]
};

export const defaultPackageId = product.packages[0].id;
