"use client";

import { MotionConfig, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { stages } from "@/content/lifecycle";

export function Lifecycle() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <h2 className="text-sm text-muted">How I work through a problem</h2>
        <ol className="mt-4 border-l border-line">
          {stages.map((item, index) => (
            <li key={item.title}>
              <button
                type="button"
                aria-pressed={index === active}
                onClick={() => setActive(index)}
                className={`-ml-px min-h-11 w-full border-l-2 py-2 pl-4 text-left ${index === active ? "border-accent font-medium" : "border-transparent text-muted"}`}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ol>
        <motion.div
          key={active}
          initial={{ y: 6 }}
          animate={{ y: 0 }}
          aria-live="polite"
          className="mt-4 min-h-44 rounded-md border border-line bg-surface p-5"
        >
          <p>{stage.detail}</p>
          <p className="mt-3 text-muted">{stage.example}</p>
          <Link href={`/projects/${stage.slug}`} className="mt-3 inline-block text-accent">
            See the case study
          </Link>
        </motion.div>
      </div>
    </MotionConfig>
  );
}
