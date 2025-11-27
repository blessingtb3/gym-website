import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Train Together | Imaad & Ebrahim Gym Programs",
  description: "Structured workout programs for Imaad and Ebrahim to build strength and muscle together",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
