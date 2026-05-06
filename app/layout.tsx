import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SwiftNine HK — Bulletproof Payment Processing for eCommerce",
  description:
    "2,500+ merchants process millions every month without a single frozen fund. Get the HK Shield — a fully legal Hong Kong company structure with insider-backed payment processing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#12141d] text-white">
        {children}
      </body>
    </html>
  );
}
