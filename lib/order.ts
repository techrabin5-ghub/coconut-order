import { z } from "zod";

export const PAYMENT_METHOD = "Cash On Delivery";
export const ORDER_STATUS = "New Order";

export const orderSchema = z.object({
  customerName: z.string().trim().min(2, "Full name is required"),
  phoneNumber: z.string().trim().min(7, "Phone number is required"),
  email: z.email("Please enter a valid email address"),
  exactLocation: z.string().trim().min(5, "Location is required"),
  productName: z.string().trim().min(1, "Product name is required"),
  quantity: z.coerce.number().int().min(1, "Quantity must be at least 1"),
  pricePerPiece: z.coerce.number().positive("Price per piece must be valid"),
  totalPrice: z.coerce.number().positive("Total price must be valid"),
  packageLabel: z.string().trim().optional()
});

export type OrderInput = z.infer<typeof orderSchema>;

export type OrderRecord = OrderInput & {
  orderId: string;
  dateTime: string;
  paymentMethod: string;
  orderStatus: string;
  notes: string;
};

export function generateOrderId() {
  const stamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `COCO-${stamp}-${random}`;
}

export function toOrderRecord(input: OrderInput): OrderRecord {
  return {
    ...input,
    orderId: generateOrderId(),
    dateTime: new Date().toLocaleString("en-NP", {
      dateStyle: "medium",
      timeStyle: "short"
    }),
    paymentMethod: PAYMENT_METHOD,
    orderStatus: ORDER_STATUS,
    notes: ""
  };
}
