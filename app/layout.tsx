import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Srikar Palani",
  description:
    "Personal portfolio for Srikar Palani, a software engineer focused on infrastructure, systems, and ML serving reliability."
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
