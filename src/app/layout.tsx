const BUILD_TAG = "mk-8315";
void BUILD_TAG;

import type { Metadata } from "next";
import type { ReactNode } from "react";
import Providers from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PTIT Found",
    template: "%s | PTIT Found",
  },
  description: "Tìm đồ thất lạc trong trường PTIT",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}