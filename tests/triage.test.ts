import assert from "node:assert/strict";
import { test } from "node:test";
import { rankTeams } from "../src/lib/rank.ts";
import { triage, withTeam } from "../src/lib/triage.ts";

test("fraud is high urgency and goes to the fraud team", () => {
  const r = triage("There is a transfer I didn’t make. My account was hacked.");
  assert.equal(r.urgency, "High");
  assert.equal(r.team, "Fraud");
  assert.equal(r.regulatory, false);
});

test("emails and long numbers are masked", () => {
  const r = triage("Mail me at a.b@example.com or call +61 400 000 000 about card 4111-1111-1111-1111");
  assert.equal(r.masked, "Mail me at [email] or call [number] about card [number]");
  assert.equal(r.maskedCount, 3);
});

test("amounts and short numbers are kept", () => {
  assert.equal(triage("I was charged $250 on 3 May 2026").maskedCount, 0);
});

test("a regulator mention is flagged and never low urgency", () => {
  const r = triage("I will take this to the ombudsman.");
  assert.equal(r.regulatory, true);
  assert.equal(r.urgency, "Medium");
});

test("a duplicate charge goes to payments", () => {
  const r = triage("I was charged twice for one payment");
  assert.equal(r.team, "Payments");
  assert.equal(r.urgency, "Medium");
});

test("routine feedback is low urgency", () => {
  const r = triage("The new colours are hard to read");
  assert.equal(r.urgency, "Low");
  assert.equal(r.team, "General support");
});

test("the model chooses the team and hardship raises urgency", () => {
  const r = withTeam(triage("My shop closed and I need to pause my loan."), "Financial assistance");
  assert.equal(r.team, "Financial assistance");
  assert.equal(r.urgency, "High");
});

test("a fraud signal from the rules overrides the model", () => {
  assert.equal(withTeam(triage("There is a transfer I did not make"), "Payments").team, "Fraud");
});

test("teams are ranked by their closest examples", () => {
  const ranking = rankTeams([1, 0], [[1, 0], [0, 1], [0.6, 0.8]], ["A", "B", "B"]);
  assert.deepEqual(ranking.map((x) => x.team), ["A", "B"]);
  assert.equal(ranking[1].score, 0.3);
});
