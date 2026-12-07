import { describe, expect, it } from "vitest";
import { allLessons, courses, scoredExercises } from "@/content/courses";
import { scoreAnswers } from "@/features/progress/server-logic";
import type { Exercise } from "@/types/course";

const perfect = (ex: Exercise): unknown => {
  switch (ex.type) {
    case "mcq": case "fill": case "listen": return { type: ex.type, choice: ex.answer };
    case "match": return { type: "match", pairs: ex.pairs.map((p) => [p.left, p.right]) };
    case "build": return { type: "build", tokens: ex.answer };
    case "translate": return { type: "translate", text: ex.accepted[0] };
  }
};
const wrong = (ex: Exercise): unknown => {
  switch (ex.type) {
    case "mcq": case "fill": case "listen": return { type: ex.type, choice: (ex.answer + 1) % ex.choices.length };
    case "match": return { type: "match", pairs: ex.pairs.map((p, i) => [p.left, ex.pairs[(i + 1) % ex.pairs.length].right]) };
    case "build": return { type: "build", tokens: [...ex.answer].reverse().concat(["zzz"]) };
    case "translate": return { type: "translate", text: "zzz not an answer" };
  }
};

describe("every lesson can be finished perfectly, and wrong answers are caught (checked with the server's own scoring)", () => {
  for (const c of courses) for (const l of allLessons(c)) {
    it(`${l.id}: perfect answers score full marks, wrong answers score zero`, () => {
      const scored = scoredExercises(l);
      const good = Object.fromEntries(l.exercises.map((e) => [e.id, perfect(e)]));
      const bad = Object.fromEntries(l.exercises.map((e) => [e.id, wrong(e)]));
      expect(scoreAnswers(l, good)).toEqual({ firstTryCorrect: scored.length, total: scored.length });
      expect(scoreAnswers(l, bad).firstTryCorrect).toBe(0);
    });
  }
  it("every accepted translation is accepted", () => {
    for (const c of courses) for (const l of allLessons(c)) for (const e of l.exercises) if (e.type === "translate") for (const a of e.accepted) expect(scoreAnswers({ ...l, exercises: [e] }, { [e.id]: { type: "translate", text: a } }).firstTryCorrect, `${l.id}/${e.id}: ${a}`).toBe(1);
  });
});
