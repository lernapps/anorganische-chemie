import { describe, expect, it } from "vite-plus/test";
import { naivLadung, naivNeutronen } from "./TeilchenAufgaben.ts";

/** Ordnungszahl and Neutronen of the elements 1 to 20, as in data/atome.yaml. */
const NEUTRONEN = [0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16, 18, 22, 20, 20];
/** The elements the page draws: its `where` keeps those whose numbers of neutrons and protons differ. */
const ELEMENTE = NEUTRONEN.map((neutronen, i) => ({
  ordnungszahl: i + 1,
  neutronen,
  massenzahl: i + 1 + neutronen,
})).filter((e) => e.neutronen !== e.ordnungszahl);
/** The ions the page draws: the `where` of ladung-bestimmen (protons, electrons). */
const IONEN = [
  [3, 2],
  [11, 10],
  [19, 18],
  [12, 10],
  [20, 18],
  [13, 10],
  [9, 10],
  [17, 18],
  [8, 10],
  [16, 18],
  [7, 10],
].map(([p, n]) => ({ p: p!, n: n! }));

/** 67 seeds: how often the naive solver is wrong, and the share of the most frequent right answer. */
function pruefen<T>(aufgaben: T[], richtig: (a: T) => number, naiv: (a: T) => number) {
  const gezogen = Array.from({ length: 67 }, (_, seed) => aufgaben[(seed * 7) % aufgaben.length]!);
  const antworten = gezogen.map(richtig);
  const haeufigste = Math.max(...antworten.map((a) => antworten.filter((b) => a === b).length));
  return { falsch: gezogen.filter((a) => naiv(a) !== richtig(a)).length / 67, fest: haeufigste / 67 };
}

describe("naive solvers", () => {
  it.each([
    ["neutronen-berechnen", pruefen(ELEMENTE, (e) => e.neutronen, naivNeutronen)],
    ["ladung-bestimmen", pruefen(IONEN, (t) => t.p - t.n, naivLadung)],
  ])("%s", (_, ergebnis) => {
    expect(ergebnis.falsch).toBeGreaterThanOrEqual(0.7);
    expect(ergebnis.fest).toBeLessThanOrEqual(0.3);
  });
});
