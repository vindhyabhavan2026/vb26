"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/track";

export default function PageViewTracker({
  event,
  params,
}: {
  event: string;
  params?: Record<string, unknown>;
}) {
  useEffect(() => {
    trackEvent(event, params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
