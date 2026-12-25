import { describe, expect, it } from "vite-plus/test";
import daten from "../data/schalen.yaml?raw";
import { check, generate, mistakes, naiv, reason, solution, wrong, type Props, type Task } from "./SchalenBaukasten.ts";

const elemente = daten
  .split(/^- \{/m)
  .slice(1)
  .map((satz) => ({
    symbol: /symbol: (\w+)/.exec(satz)![1]!,
    name: /de: (\w+)/.exec(satz)![1]!,
    ordnungszahl: Number(/ordnungszahl: (\d+)/.exec(satz)![1]),
  }));
const props: Props = { elemente };
const atom = (z: number): Task => ({ symbol: "X", name: "X", ordnungszahl: z });

describe("shell builder", () => {
  it("knows the 20 elements", () => expect(elemente).toHaveLength(20));

  it("fills the shells 2, 8, 8, then 2", () => {
    expect(solution(atom(1))).toEqual([1, 0, 0, 0]);
    expect(solution(atom(11))).toEqual([2, 8, 1, 0]);
    expect(solution(atom(19))).toEqual([2, 8, 8, 1]);
    expect(solution(atom(20))).toEqual([2, 8, 8, 2]);
  });

  it("accepts only that distribution", () => {
    for (let seed = 1; seed <= 50; seed++) {
      const task = generate(seed, props);
      expect(check(task, solution(task))).toBe(true);
      expect(check(task, wrong(task))).toBe(false);
      for (const each of mistakes(task)) if (each) expect(check(task, each)).toBe(false);
    }
  });

  it("names the mistake, never the number", () => {
    const na = atom(11);
    expect(reason(na, [2, 8, 2, 0], props, "de")).toMatch(/Summe/);
    expect(reason(na, [11, 0, 0, 0], props, "de")).toMatch(/zu voll/);
    expect(reason(na, [2, 7, 2, 0], props, "de")).toMatch(/von innen/);
    expect(reason(na, [2, 8, 1, 0], props, "de")).toBeUndefined();
    for (const answer of [
      [11, 0, 0, 0],
      [2, 8, 2, 0],
    ])
      expect(reason(na, answer, props, "en")).not.toMatch(/\d/);
  });

  it("is not solved by the naive solver in at least 70 % of 67 draws, and no answer is right in more than 30 %", () => {
    const gezogen = Array.from({ length: 67 }, (_, seed) => generate(seed + 1, props));
    expect(gezogen.filter((task) => !check(task, naiv(task))).length).toBeGreaterThanOrEqual(47);
    const anzahl = new Map<string, number>();
    for (const task of gezogen) anzahl.set(String(solution(task)), (anzahl.get(String(solution(task))) ?? 0) + 1);
    expect(Math.max(...anzahl.values())).toBeLessThanOrEqual(20);
  });
});
