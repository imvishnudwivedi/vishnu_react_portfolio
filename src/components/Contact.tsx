"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

// Public Web3Forms key: it can only send mail to the address it was created for.
const formKey = "006b5d96-3c0a-4368-9b26-d11ba2359d0a";
const field = "mt-1 w-full rounded-md border border-[#7d879a] bg-bg px-4 py-3 text-base";

export function Contact() {
  const [copied, setCopied] = useState<"" | "yes" | "no">("");
  const [status, setStatus] = useState<"" | "sending" | "sent" | "failed">("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", formKey);
    // These two lines are what shows in the inbox list.
    data.append("from_name", `${data.get("name")} (via portfolio)`);
    data.set("subject", `Portfolio: ${data.get("subject")}`);
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(20000),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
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
        <label className="font-semibold">Your email<input id="email" name="email" type="email" required autoComplete="email" className={field} /></label>
        <label className="font-semibold">Subject<input id="subject" name="subject" required className={field} /></label>
        <label className="font-semibold">Message<textarea id="message" name="message" required rows={5} className={field} /></label>
        {/* Hidden from people; bots that tick it are dropped. */}
        <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" />
        <div>
          <button type="submit" disabled={status === "sending"} className="min-h-12 rounded-md bg-ink px-6 font-bold text-bg hover:opacity-90 disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" className="mt-3 font-semibold">
            {status === "sent" && "Message sent. Thank you, I will reply by email."}
            {status === "failed" && (
              <>Your message was not sent. Try again, or email me at <a href={`mailto:${profile.email}`} className="underline [overflow-wrap:anywhere]">{profile.email}</a>.</>
            )}
          </p>
          <p className="mt-2 text-[15px] text-soft">Messages are delivered to my inbox through Web3Forms.</p>
        </div>
      </form>
    </div>
  );
}
