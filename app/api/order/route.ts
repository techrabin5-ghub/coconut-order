import { NextResponse } from "next/server";
import { appendOrderToSheet } from "@/lib/google-sheets";
import { sendOrderEmails } from "@/lib/mailer";
import { orderSchema, toOrderRecord } from "@/lib/order";
import { ZodError } from "zod";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = orderSchema.parse(body);
    const order = toOrderRecord(input);

    await appendOrderToSheet(order);
    await sendOrderEmails(order);

    return NextResponse.json({
      success: true,
      orderId: order.orderId
    });
  } catch (error) {
    if (error instanceof ZodError) {
      const fieldErrors = error.issues.reduce<Record<string, string>>((accumulator, issue) => {
        const fieldName = String(issue.path[0] ?? "submission");
        if (!accumulator[fieldName]) {
          accumulator[fieldName] = issue.message;
        }
        return accumulator;
      }, {});

      return NextResponse.json(
        {
          success: false,
          error: "Please complete all required fields correctly.",
          fieldErrors
        },
        { status: 400 }
      );
    }

    if (error instanceof Error) {
      console.error("Order submission error:", error);
      return NextResponse.json(
        {
          success: false,
          error: error.message || "Order submission failed."
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Order submission failed."
      },
      { status: 500 }
    );
  }
}
