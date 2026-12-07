"use client";

import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StatusPageView } from "@/components/sections/StatusPageView";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-foreground">
        <StatusPageView
          code="500"
          title="Application error"
          description="A critical error occurred while rendering this request."
          onRetry={() => reset()}
        />
      </body>
    </html>
  );
}
