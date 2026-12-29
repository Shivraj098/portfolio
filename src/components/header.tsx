"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks, site } from "@/lib/site";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="border-b border-line"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
    >
      <div className="shell flex flex-wrap items-center justify-between gap-x-4 py-4">
        <Link href="/" className="font-display text-2xl" onClick={() => setOpen(false)}>
          {site.name}
        </Link>
        <div className="flex items-center gap-2 lg:order-last">
          <ThemeToggle />
          <button
            type="button"
            className="min-h-11 rounded-md border border-line px-3 text-sm lg:hidden"
            aria-expanded={open}
            aria-controls="primary-nav"
            onClick={() => setOpen(!open)}
          >
            Menu
          </button>
        </div>
        <nav
          id="primary-nav"
          aria-label="Primary"
          className={`${open ? "flex" : "hidden"} w-full flex-col pt-3 lg:ml-auto lg:flex lg:w-auto lg:flex-row lg:gap-7 lg:pt-0`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2.5 text-sm text-muted hover:text-text"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
