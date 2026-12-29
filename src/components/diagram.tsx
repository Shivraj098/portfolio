"use client";

import { useState } from "react";
import type { Architecture } from "@/content/architecture";

const y = (index: number) => index * 100 + 30;

export function Diagram({ repo, parts, links, sha }: Architecture & { sha: string }) {
  const [active, setActive] = useState(0);
  const part = parts[active];

  return (
    <div className="grid items-start gap-8 md:grid-cols-2">
      <svg
        viewBox={`0 0 320 ${parts.length * 100}`}
        className="w-full max-w-sm"
        role="group"
        aria-label="Architecture diagram. Select a component for details."
      >
        {links.map(([from, to]) => (
          <path
            key={`${from}-${to}`}
            d={
              to - from === 1
                ? `M130 ${y(from) + 26}V${y(to) - 26}`
                : `M250 ${y(from)}C315 ${y(from)} 315 ${y(to)} 250 ${y(to)}`
            }
            fill="none"
            strokeWidth={from === active || to === active ? 2.5 : 1}
            className={from === active || to === active ? "stroke-accent" : "stroke-muted"}
          />
        ))}
        {parts.map((item, index) => (
          <g
            key={item.name}
            role="button"
            tabIndex={0}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActive(index);
              }
            }}
            className="cursor-pointer"
          >
            <rect
              x="10"
              y={y(index) - 26}
              width="240"
              height="52"
              rx="6"
              strokeWidth={index === active ? 2.5 : 1}
              className={`fill-surface ${index === active ? "stroke-accent" : "stroke-line"}`}
            />
            <text x="130" y={y(index) + 5} textAnchor="middle" className="fill-text text-[15px]">
              {item.name}
            </text>
          </g>
        ))}
      </svg>
      <div aria-live="polite" className="rounded-md border border-line bg-surface p-5">
        <h3 className="text-lg font-medium">{part.name}</h3>
        <h4 className="mt-4 text-sm text-muted">In this project</h4>
        <p className="mt-1">{part.role}</p>
        <h4 className="mt-4 text-sm text-muted">The general idea</h4>
        <p className="mt-1">{part.concept}</p>
        <a
          href={`https://github.com/Shivraj098/${repo}/tree/${sha}/${part.path}`}
          className="mt-4 inline-block font-mono text-sm break-all text-accent"
        >
          {part.path}
        </a>
      </div>
      <details className="md:col-span-2">
        <summary className="min-h-11 cursor-pointer text-accent">
          Read all components as text
        </summary>
        <dl className="mt-3 grid gap-4">
          {parts.map((item) => (
            <div key={item.name}>
              <dt className="font-medium">{item.name}</dt>
              <dd className="text-muted">
                {item.role} {item.concept}
              </dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}
