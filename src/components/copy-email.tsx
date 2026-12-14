"use client";

import { CopyIcon } from "@phosphor-icons/react/ssr";
import { useEffect, useRef, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied");
    } catch {
      setMessage("Select the email to copy it manually");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 3000);
  }

  return (
    <div className="copy-email interactive">
      <button type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        <CopyIcon size={22} aria-hidden="true" />
      </button>
      <span role="status">{message}</span>
    </div>
  );
}
