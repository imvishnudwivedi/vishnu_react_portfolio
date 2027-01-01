"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  ["Validate", "Check the account, limit and recipient"],
  ["Claim the key", "Record the payment key before any money moves"],
  ["Send", "Hand the payment to the network"],
  ["Confirm", "Store the result and show a receipt"],
];

type Entry = { id: number; ok: boolean; text: string };

export function PaymentDemo() {
  const [step, setStep] = useState(-1);
  const [payment, setPayment] = useState(1);
  const [log, setLog] = useState<Entry[]>([]);
  const nextId = useRef(0);

  const key = `pay-${String(payment).padStart(3, "0")}`;
  const started = step >= 0;
  const done = step === steps.length;

  const add = (ok: boolean, text: string) =>
    setLog((l) => [{ id: nextId.current++, ok, text }, ...l].slice(0, 4));

  useEffect(() => {
    if (!started || done) return;
    const t = setTimeout(() => setStep((s) => s + 1), 800);
    return () => clearTimeout(t);
  }, [step, started, done]);

  function send() {
    if (started) {
      add(false, `${key} already exists. Duplicate blocked, no money moved.`);
      return;
    }
    add(true, `${key} accepted. $50.00 is on its way.`);
    setStep(0);
  }

  function fresh() {
    setPayment((p) => p + 1);
    setStep(-1);
  }

  return (
    <section aria-labelledby="demo-title" className="bg-deep text-white">
      <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 id="demo-title" className="text-3xl font-bold md:text-[44px]">Try to pay twice</h2>
          <p className="mt-5 max-w-[46ch] text-[#c6d0e0]">
            People double-tap, networks retry, browsers reload. A payment system has to treat all of that as one payment.
            Press the button as often as you like: the key is claimed once, so the money moves once.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={send} className="min-h-12 rounded-md bg-[#ff7a66] px-6 font-bold text-[#13203a] hover:bg-[#ff9484]">
              Send $50.00
            </button>
            <button
              type="button"
              onClick={fresh}
              disabled={!done}
              className="min-h-12 rounded-md border border-[#6d7c96] px-6 font-semibold enabled:hover:border-white disabled:cursor-not-allowed disabled:text-[#8f9cb3]"
            >
              New payment
            </button>
          </div>
          <p className="mt-5 text-[15px] text-[#aab6ca]">A simplified simulation. It is not connected to any bank.</p>
        </div>
        <div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {steps.map(([name, text], i) => {
              const state = step > i ? "Done" : step === i ? "Running" : "Waiting";
              return (
                <li
                  key={name}
                  className={`rounded-md p-5 transition-colors duration-300 ${step > i ? "bg-[#e9f0f2] text-[#13203a]" : step === i ? "bg-[#ff7a66] text-[#13203a]" : "bg-[#1f2f50]"}`}
                >
                  <div className="flex justify-between gap-3">
                    <h3 className="text-xl font-bold">{name}</h3>
                    <span className="text-[15px]">{state}</span>
                  </div>
                  <p className="mt-2 text-[15px] leading-snug">{text}</p>
                </li>
              );
            })}
          </ol>
          <div role="log" aria-label="Payment log" className="mt-6 min-h-40 border-t border-[#3a4b6e] pt-4 text-[15px]">
            {log.length === 0 && <p className="text-[#aab6ca]">Payment key {key} is ready and unused.</p>}
            {log.map((e) => (
              <p key={e.id} className="py-1">
                <strong className={e.ok ? "text-white" : "text-[#ff9484]"}>{e.ok ? "Accepted" : "Blocked"}</strong>{" "}
                <span className="text-[#c6d0e0]">{e.text}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
