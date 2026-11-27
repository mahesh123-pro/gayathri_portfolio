"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  }
  return (
    <div className="copy-email">
      <button className="icon-button" aria-label="Copy email address" onClick={copy}>
        {state === "copied" ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <span className="sr-only" role="status">
        {state === "copied"
          ? "Email address copied."
          : state === "failed"
            ? "Copy unavailable. Select the email address or use the email link."
            : ""}
      </span>
    </div>
  );
}
