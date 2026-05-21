import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "COCO Fresh | Premium Fresh Coconut",
  description: "Farm-fresh coconuts delivered to your door with cash on delivery available."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
