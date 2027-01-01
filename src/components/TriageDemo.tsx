"use client";

import { useEffect, useRef, useState } from "react";
import type { Ranking } from "@/lib/rank";
import { triage, withTeam } from "@/lib/triage";

const MODEL_MB = 23;
type Ai = { state: "off" | "loading" | "on" | "failed"; mb: number; text?: string; ranking?: Ranking };

const samples = [
  ["Unknown transfer", "There is a $900 transfer on my account that I did not make. Please call me on 0400 000 000 before more money goes."],
  ["Charged twice", "I was charged twice for the same payment and nobody has replied. If this is not fixed I will go to the ombudsman. My email is sam@example.com."],
  ["App feedback", "The new menu in the app is confusing. It takes me longer to find my statements."],
];

export function TriageDemo() {
  const [text, setText] = useState(samples[1][1]);
  const [ai, setAi] = useState<Ai>({ state: "off", mb: 0 });
  const worker = useRef<Worker | null>(null);
  const latest = useRef({ id: 0, text: "" });

  const rules = triage(text);
  const empty = !text.trim();
  const ranking = ai.state === "on" && ai.text === rules.masked ? ai.ranking : undefined;
  const r = ranking ? withTeam(rules, ranking[0].team) : rules;
  const thinking = ai.state === "on" && !ranking;

  function ask(masked: string) {
    latest.current = { id: latest.current.id + 1, text: masked };
    worker.current?.postMessage(latest.current);
  }

  function start() {
    setAi({ state: "loading", mb: 0 });
    worker.current?.terminate();
    const w = new Worker(new URL("../lib/router.worker.ts", import.meta.url), { type: "module" });
    const fail = () => {
      w.terminate();
      setAi({ state: "failed", mb: 0 });
    };
    w.onerror = fail;
    w.onmessage = ({ data }) => {
      if (data.type === "progress") setAi((a) => ({ ...a, mb: Math.round(data.loaded / 1e6) }));
      else if (data.type === "error") fail();
      else if (data.id === latest.current.id) setAi({ state: "on", mb: MODEL_MB, text: latest.current.text, ranking: data.ranking });
      else setAi((a) => ({ ...a, state: "on" }));
    };
    worker.current = w;
    ask(rules.masked);
  }

  // The model only ever receives the masked text.
  const on = ai.state === "on" || ai.state === "loading";
  useEffect(() => {
    if (!on || empty || latest.current.text === rules.masked) return;
    const t = setTimeout(() => ask(rules.masked), 350);
    return () => clearTimeout(t);
  }, [on, empty, rules.masked]);

  useEffect(() => () => worker.current?.terminate(), []);
  const rows = [
    ["Urgency", r.urgency],
    ["Regulatory", r.regulatory ? "Yes, flag for review" : "No"],
    ["Send to", thinking ? "Reading…" : r.team],
  ];
  return (
    <section aria-labelledby="triage-title" className="bg-panel">
      <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="triage-title" className="text-3xl font-bold md:text-[44px]">Route a complaint</h2>
          <p className="mt-5 max-w-[50ch] text-soft">
            Pick a sample or write your own. Personal details are masked first, then the message gets an urgency, a regulatory flag and a team.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {samples.map(([label, body]) => (
              <button
                key={label}
                type="button"
                aria-pressed={text === body}
                onClick={() => setText(body)}
                className="min-h-11 rounded-md border border-ink px-4 font-semibold hover:bg-bg aria-pressed:bg-ink aria-pressed:text-bg"
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mt-6 border-t border-line pt-5">
            {ai.state === "off" || ai.state === "failed" ? (
              <button type="button" onClick={start} className="min-h-12 rounded-md bg-accent px-6 font-bold text-bg hover:opacity-90">
                {ai.state === "failed" ? "Try the AI model again" : `Turn on the AI model (about 30 MB)`}
              </button>
            ) : (
              <p className="font-bold">{ai.state === "loading" ? (ai.mb < MODEL_MB ? `Downloading the model: ${ai.mb} of ${MODEL_MB} MB` : "Starting the model…") : "AI model is on"}</p>
            )}
            <p role="status" className="mt-2 max-w-[56ch] text-[15px] text-soft">
              {ai.state === "failed"
                ? "The model could not load, so simple rules are choosing the team."
                : ai.state === "on"
                  ? "A language model on your device compares the meaning of the message with labelled examples to choose the team. Rules still handle masking and obvious fraud."
                  : "Until then, simple keyword rules choose the team."}
            </p>
          </div>
          <label htmlFor="complaint" className="mt-6 block font-semibold">Complaint</label>
          <textarea
            id="complaint"
            rows={5}
            maxLength={600}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mt-1 w-full rounded-md border border-[#7d879a] bg-bg px-4 py-3 text-base"
          />
          <p className="mt-3 max-w-[56ch] text-[15px] text-soft">
            Everything runs in your browser and nothing you type is sent anywhere. This is a small public demo, separate from the agent I built at work, which used Pydantic AI and Claude on AWS Bedrock.
          </p>
        </div>
        <div className="rounded-md bg-bg p-6 md:p-9" aria-live="polite">
          {empty ? (
            <p className="text-soft">Write a complaint to see where it goes.</p>
          ) : (
            <>
              <dl>
                {rows.map(([k, v]) => (
                  <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-6 border-b border-line py-4 first:pt-0">
                    <dt className="text-soft">{k}</dt>
                    <dd className={`text-2xl font-bold ${v === "High" || (k === "Regulatory" && r.regulatory) ? "text-accent" : ""}`}>{v}</dd>
                  </div>
                ))}
              </dl>
              {ranking && (
                <>
                  <h3 className="mt-6 font-bold">How close the message is to each team</h3>
                  <ul className="mt-2 text-[15px]">
                    {ranking.map(({ team, score }) => (
                      <li key={team} className="grid grid-cols-[150px_minmax(0,1fr)_36px] items-center gap-3 py-1">
                        <span>{team}</span>
                        <span className="h-2.5 rounded-sm bg-panel"><span className="block h-full rounded-sm bg-accent" style={{ width: `${Math.max(0, Math.min(1, score)) * 100}%` }} /></span>
                        <span className="text-right tabular-nums">{score.toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <h3 className="mt-6 font-bold">Why</h3>
              <p className="mt-1 text-soft">{r.reasons.length ? `Found: ${r.reasons.join("; ")}.` : "No urgent or regulatory signals found."}</p>
              <h3 className="mt-6 font-bold">What the agent would see</h3>
              <p className="mt-1 text-soft [overflow-wrap:anywhere]">{r.masked}</p>
              <p className="mt-2 text-[15px] text-soft">{r.maskedCount} personal {r.maskedCount === 1 ? "detail" : "details"} masked</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
