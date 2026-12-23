import { describe, expect, it } from "vitest";
import {
  check,
  describe as describeTask,
  formula,
  generate,
  mistakes,
  naiv,
  places,
  reason,
  solution,
} from "./FormelBaukasten.ts";

const water = generate(1);

describe("check", () => {
  it("accepts two water molecules and rejects the typical mistakes with their reasons", () => {
    expect(check(water, { particles: 2, H: 2, C: 0, N: 0, O: 1 })).toBe(true);
    expect(reason(water, solution(water), {}, "de")).toBeUndefined();
    const [merged, single] = mistakes(water);
    expect(reason(water, merged!, {}, "de")).toContain("in ein Teilchen");
    expect(reason(water, single!, {}, "de")).toContain("wie viele Teilchen");
    expect(reason(water, { particles: 2, H: 1, C: 0, N: 0, O: 2 }, {}, "de")).toContain("Zahl der Teilchen stimmt");
    expect(reason(water, { particles: 3, H: 1, C: 0, N: 0, O: 2 }, {}, "de")).toContain("zwei Schritten");
  });
});

describe("formula", () => {
  it("writes indices and leaves out ones", () => {
    expect(formula(2, water.atoms)).toBe("2 H₂O");
    expect(formula(1, { H: 3, C: 0, N: 1, O: 0 })).toBe("NH₃");
    expect(formula(3, { H: 0, C: 1, N: 0, O: 2 })).toBe("3 CO₂");
    expect(formula(1, { H: 0, C: 0, N: 0, O: 0 })).toBe("");
    expect(describeTask(water, {}, "de").task).toBe("Baue 2 H₂O aus Atomkugeln.");
  });
});

describe("the naive solver over 67 seeds (epic/regeln.md §4)", () => {
  const drawn = Array.from({ length: 67 }, (_, i) => generate(i + 1));

  it("is wrong in at least 70 %", () => {
    expect(drawn.filter((t) => !check(t, naiv(t))).length).toBeGreaterThanOrEqual(47);
  });

  it("has no fixed answer right in more than 30 %", () => {
    const counts = new Map<string, number>();
    for (const t of drawn) counts.set(formula(t.k, t.atoms), (counts.get(formula(t.k, t.atoms)) ?? 0) + 1);
    expect(Math.max(...counts.values())).toBeLessThanOrEqual(20);
  });
});

describe("places", () => {
  it("puts the carbon atom between the two oxygen atoms and draws every atom once", () => {
    const co2 = places({ H: 0, C: 1, N: 0, O: 2 });
    expect(co2[0]!.element).toBe("C");
    expect(co2).toHaveLength(3);
  });
});
