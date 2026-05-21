import nodemailer from "nodemailer";
import type { OrderRecord } from "@/lib/order";
import { getServerEnv } from "@/lib/env";
import { buildBusinessOrderEmail, buildCustomerOrderEmail } from "@/lib/email-templates";

export async function sendOrderEmails(order: OrderRecord) {
  const env = getServerEnv();

  const transporter = nodemailer.createTransport({
    host: env.smtpHost,
    port: env.smtpPort,
    secure: env.smtpPort === 465,
    auth: {
      user: env.smtpUser,
      pass: env.smtpPass
    }
  });

  await transporter.sendMail({
    from: env.emailFrom,
    to: env.businessEmail,
    replyTo: env.emailFrom,
    subject: `New Product Order Received - ${order.orderId}`,
    html: buildBusinessOrderEmail(order, env.brandName)
  });

  await transporter.sendMail({
    from: env.emailFrom,
    to: order.email,
    replyTo: env.emailFrom,
    subject: `Your Order Has Been Received - ${env.brandName}`,
    html: buildCustomerOrderEmail(order, env.brandName, env.emailFrom)
  });
}
