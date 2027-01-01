"use client";

import Image from "next/image";
import { useState } from "react";
import { sites } from "@/data/profile";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const FIRST = 8;

export function Websites() {
  const [all, setAll] = useState(false);
  const shown = all ? sites : sites.slice(0, FIRST);
  return (
    <>
      <ul id="site-grid" className="mt-10 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((s) => (
          <li key={s.image}>
            <Image
              src={`${base}/sites/${s.image}.webp`}
              alt={`Screenshot of the ${s.name} website`}
              width={640}
              height={400}
              className="w-full rounded-md border border-line"
            />
            <p className="mt-2 font-semibold leading-snug">
              {s.href ? (
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                  {s.name}
                </a>
              ) : (
                <span className="inline-block py-1">{s.name}</span>
              )}
            </p>
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-expanded={all}
        aria-controls="site-grid"
        onClick={() => setAll(!all)}
        className="mt-10 min-h-12 rounded-md border border-ink px-6 font-semibold hover:bg-panel"
      >
        {all ? "Show fewer" : `Show all ${sites.length} websites`}
      </button>
    </>
  );
}
