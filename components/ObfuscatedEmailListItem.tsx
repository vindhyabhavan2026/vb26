"use client";
import { useState, useEffect } from "react";
import { Mail } from "lucide-react";

export default function ObfuscatedEmailListItem() {
  const [email, setEmail] = useState("");

  useEffect(() => {
    setEmail(["namaste", "vindhyabhavan.ae"].join("@"));
  }, []);

  if (!email) return null;
  return (
    <li className="inline-flex items-center gap-2">
      <Mail size={16} aria-hidden className="shrink-0" />
      <a href={`mailto:${email}`} className="hover:underline font-medium">
        {email}
      </a>
    </li>
  );
}
