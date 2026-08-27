"use client";

import { trackEvent } from "@/lib/track";
import type { AnchorHTMLAttributes, ReactNode } from "react";

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  event: string;
  eventParams?: Record<string, unknown>;
  children: ReactNode;
}

// Thin anchor wrapper that pushes a named dataLayer event on click.
// Use this in server-component pages where you can't make the whole page a
// client component (e.g. when you need to keep metadata exports).
export default function TrackableLink({ event, eventParams, children, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        trackEvent(event, eventParams);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
