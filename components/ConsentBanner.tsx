"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "vindhya_consent_v1";

function pushConsentUpdate(granted: boolean) {
  if (typeof window === "undefined") return;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any;
  if (typeof w.gtag === "function") {
    w.gtag("consent", "update", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: granted ? "granted" : "denied",
      functionality_storage: "granted",
      personalization_storage: "denied",
      security_storage: "granted",
    });
  }
}

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      setVisible(true);
    } else if (stored === "granted") {
      pushConsentUpdate(true);
    }
  }, []);

  function accept() {
    localStorage.setItem(STORAGE_KEY, "granted");
    pushConsentUpdate(true);
    setVisible(false);
  }

  function decline() {
    localStorage.setItem(STORAGE_KEY, "denied");
    pushConsentUpdate(false);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cookie consent"
      className="fixed bottom-0 inset-x-0 z-50 bg-charcoal text-cream shadow-2xl"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm leading-relaxed flex-1 min-w-[240px] text-cream/90">
          We use analytics cookies to understand how visitors use our site. No advertising cookies are used.{" "}
          <Link href="/privacy-policy/" className="underline hover:text-saffron transition-colors">
            Privacy policy
          </Link>
          .
        </p>
        <div className="flex gap-3 shrink-0">
          <button
            type="button"
            onClick={decline}
            className="rounded-xl border border-cream/30 hover:border-cream/60 text-cream px-4 py-2 text-sm font-medium transition-colors min-h-[44px]"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={accept}
            className="rounded-xl bg-saffron hover:brightness-95 text-maroon px-4 py-2 text-sm font-medium transition-colors min-h-[44px]"
          >
            Accept analytics
          </button>
        </div>
      </div>
    </div>
  );
}
