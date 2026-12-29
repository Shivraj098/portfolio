"use client";

import { useState } from "react";

export function CodeExcerpt({ path, code, url }: { path: string; code: string; url: string }) {
  const [status, setStatus] = useState("Copy code");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
  }

  return (
    <details className="rounded-md border border-line bg-surface">
      <summary className="cursor-pointer p-4 font-mono text-sm break-all">{path}</summary>
      <div className="border-t border-line p-4">
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <button type="button" onClick={copy} className="min-h-11 text-accent">
            {status}
          </button>
          <a href={url} className="text-accent">
            View source on GitHub
          </a>
        </div>
        <pre className="mt-3 overflow-x-auto font-mono text-sm leading-relaxed">
          <code>{code}</code>
        </pre>
      </div>
    </details>
  );
}
