import { describe, expect, it } from "vitest";
import { naiv } from "./FormelAufgaben.ts";

// The same draws and solutions as in the pages of the chapter formeln.
const draws = Array.from({ length: 67 }, (_, seed) => ({
  n: 3 + ((seed * 7) % 10),
  m: 110 + ((seed * 13) % 81),
  k: 2 + ((seed * 3) % 5),
  c: 2 + ((seed * 5) % 8),
}));

const tasks = {
  "sauerstoff-atome-vorher": draws.map((d) => [naiv["sauerstoff-atome-vorher"](d.n), 2 * d.n]),
  "waage-nach-verbrennen": draws.map((d) => [naiv["waage-nach-verbrennen"](d.m, d.k), d.m]),
  "atome-in-ammoniak": draws.map((d) => [naiv["atome-in-ammoniak"](d.c), 4 * d.c]),
};

describe.each(Object.entries(tasks))("%s", (_id, pairs) => {
  it("is not solved by the naive solver in at least 70 % of 67 draws", () => {
    expect(pairs.filter(([guess, right]) => guess !== right).length).toBeGreaterThanOrEqual(47);
  });

  it("has no fixed answer right in more than 30 % of 67 draws", () => {
    const counts = new Map<number, number>();
    for (const [, right] of pairs) counts.set(right!, (counts.get(right!) ?? 0) + 1);
    expect(Math.max(...counts.values())).toBeLessThanOrEqual(20);
  });
});
