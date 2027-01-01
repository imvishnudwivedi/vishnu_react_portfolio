// Rules for the complaint router demo: masking, urgency and the regulatory flag.
// The optional in-browser model (router.worker.ts) chooses the team; see withTeam.

export type Triage = {
  masked: string;
  maskedCount: number;
  urgency: "High" | "Medium" | "Low";
  regulatory: boolean;
  team: string;
  reasons: string[];
};

const MASKS: [RegExp, string][] = [
  [/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, "[email]"],
  [/(?<!\w)\+?\d(?:[ -]?\d){5,18}(?!\w)/g, "[number]"],
];

const HIGH: [RegExp, string][] = [
  [/\b(fraud\w*|scam\w*|stolen|hacked|unauthori[sz]ed)\b/i, "possible fraud"],
  [/\b(did ?n[o']?t make|did not make|don'?t recogni[sz]e)\b/i, "customer does not recognise the activity"],
  [/\b(can(?:no|')t (?:pay|afford|buy)|evict\w*|hardship)\b/i, "financial hardship"],
];
const MEDIUM: [RegExp, string][] = [
  [/\b(twice|duplicate\w*|double charged|charged two times)\b/i, "possible duplicate charge"],
  [/\b(missing|not arrived|has ?n[o']?t arrived|still waiting|delay\w*|locked out)\b/i, "money or access is delayed"],
  [/\b(third time|again and again|no one (?:has )?(?:replied|called))\b/i, "repeat contact"],
];
const REGULATORY: [RegExp, string][] = [
  [/\b(ombudsman|regulator|lawyer|legal action|privacy|data breach|discriminat\w*)\b/i, "mentions a regulator, legal action or privacy"],
];
const TEAMS: [RegExp, string][] = [
  [/\b(fraud\w*|scam\w*|stolen|hacked|unauthori[sz]ed|recogni[sz]e|did ?n[o']?t make|did not make)\b/i, "Fraud"],
  [/\b(hardship|can(?:no|')t (?:pay|afford)|evict\w*)\b/i, "Financial assistance"],
  [/\b(payment|transfer\w*|charged|refund\w*|fees?)\b/i, "Payments"],
  [/\b(app|login|log in|password|website|locked out)\b/i, "Digital support"],
];

// Uses the team the model chose. A fraud signal found by the rules always wins, and
// fraud or hardship is never treated as less than high urgency.
export function withTeam(rules: Triage, modelTeam: string): Triage {
  const team = rules.team === "Fraud" ? "Fraud" : modelTeam;
  const raise = rules.urgency !== "High" && (team === "Fraud" || team === "Financial assistance");
  return {
    ...rules,
    team,
    urgency: raise ? "High" : rules.urgency,
    reasons: raise
      ? [...rules.reasons, `the model reads this as ${team.toLowerCase()}`]
      : team !== modelTeam
        ? [...rules.reasons, `fraud rule used instead of the model's choice, ${modelTeam}`]
        : rules.reasons,
  };
}

const hits = (text: string, rules: [RegExp, string][]) => rules.filter(([r]) => r.test(text)).map(([, why]) => why);

export function triage(input: string): Triage {
  const text = input.replace(/[\u2018\u2019]/g, "'");
  let masked = text;
  let maskedCount = 0;
  for (const [pattern, label] of MASKS) {
    masked = masked.replace(pattern, () => {
      maskedCount++;
      return label;
    });
  }
  const high = hits(text, HIGH);
  const medium = hits(text, MEDIUM);
  const legal = hits(text, REGULATORY);
  return {
    masked,
    maskedCount,
    urgency: high.length ? "High" : medium.length || legal.length ? "Medium" : "Low",
    regulatory: legal.length > 0,
    team: TEAMS.find(([r]) => r.test(text))?.[1] ?? "General support",
    reasons: [...high, ...medium, ...legal],
  };
}
