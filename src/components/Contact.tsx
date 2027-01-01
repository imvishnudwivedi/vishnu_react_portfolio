"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

const field = "mt-1 w-full rounded-md border border-[#7d879a] bg-bg px-4 py-3 text-base";

export function Contact() {
  const [copied, setCopied] = useState<"" | "yes" | "no">("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\n${d.get("name")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(String(d.get("subject")))}&body=${encodeURIComponent(body)}`;
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="text-3xl font-bold md:text-[44px]">Get in touch</h2>
        <p className="mt-5 max-w-[46ch] text-soft">
          Have a role, a project or a question about payments and AI systems? Send me a message.
        </p>
        <p className="mt-8 text-lg font-semibold [overflow-wrap:anywhere]">
          <a href={`mailto:${profile.email}`} className="underline decoration-accent decoration-2 underline-offset-4">{profile.email}</a>
        </p>
        <button type="button" onClick={copy} className="mt-3 min-h-11 rounded-md border border-ink px-4 font-semibold hover:bg-bg">
          {copied === "yes" ? "Copied" : "Copy email"}
        </button>
        <p role="status" className="mt-2 text-[15px] text-soft">
          {copied === "no" ? "Copying was blocked by the browser. Select the address above instead." : ""}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-7">
          {profile.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-block py-2.5 font-semibold hover:text-accent">{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
      <form onSubmit={submit} className="grid gap-5">
        <label className="font-semibold">Your name<input id="name" name="name" required autoComplete="name" className={field} /></label>
        <label className="font-semibold">Subject<input id="subject" name="subject" required className={field} /></label>
        <label className="font-semibold">Message<textarea id="message" name="message" required rows={5} className={field} /></label>
        <div>
          <button type="submit" className="min-h-12 rounded-md bg-ink px-6 font-bold text-bg hover:opacity-90">Write email</button>
          <p className="mt-3 text-[15px] text-soft">This opens your email app with the message ready to send.</p>
        </div>
      </form>
    </div>
  );
}
