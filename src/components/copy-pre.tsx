"use client";

import { useRef, useState, type ComponentProps } from "react";

export function CopyPre(props: ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState("Copy code");

  async function copy() {
    try {
      await navigator.clipboard.writeText(ref.current?.textContent ?? "");
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
  }

  return (
    <div className="mt-4">
      <button type="button" onClick={copy} className="min-h-11 text-sm text-accent">
        {status}
      </button>
      <pre {...props} ref={ref} />
    </div>
  );
}
