"use client";

import { useEffect } from "react";
import { StatusPageView } from "@/components/sections/StatusPageView";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPageView
      code="500"
      title="Internal server error"
      description="Something unexpected went wrong on our end while loading this page."
      onRetry={() => reset()}
    />
  );
}
