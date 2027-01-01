"use client";

import { useState } from "react";

const items = [
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Websites", "#websites"],
  ["Contact", "#contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="sticky top-0 z-50 border-b border-line bg-bg"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="py-2 text-lg font-bold" onClick={() => setOpen(false)}>
          Vishnu Dwivedi
        </a>
        <button
          type="button"
          className="h-11 px-2 font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col border-b border-line bg-bg px-[18px] pb-4 md:static md:flex md:flex-row md:gap-7 md:border-0 md:p-0`}
        >
          {items.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="py-3 font-medium hover:text-accent md:py-2">
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
