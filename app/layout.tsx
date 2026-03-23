import type { Metadata } from "next";
import Header from "@/components/layout/Header/Header";

import "./globals.css";

export const metadata: Metadata = {
  title: "Art Gallery",
  description: "Artwork gallery with authentication starter",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <div className="flex min-h-screen flex-col">
          <Header />
          <div className="flex-1">{children}</div>
        </div>
      </body>
    </html>
  );
}
