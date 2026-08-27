"use client";
import { useState, useEffect } from "react";

export default function ObfuscatedEmail({ className }: { className?: string }) {
  const [email, setEmail] = useState("");

  useEffect(() => {
    setEmail(["namaste", "vindhyabhavan.ae"].join("@"));
  }, []);

  if (!email) return null;
  return (
    <a href={`mailto:${email}`} className={className}>
      {email}
    </a>
  );
}
