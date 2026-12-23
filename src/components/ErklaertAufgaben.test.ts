import { describe, expect, it } from "vite-plus/test";
import profile from "../data/elementprofile.yaml?raw";
import ionenDaten from "../data/ionen.yaml?raw";
import metallDaten from "../data/metallionen.yaml?raw";
import schalenDaten from "../data/schalen.yaml?raw";
import trendDaten from "../data/trendreihe.yaml?raw";
import {
  naivAusGruppe,
  naivGroesse,
  naivGruppe,
  naivLadung,
  naivNaechster,
  naivVerhaeltnis,
} from "./ErklaertAufgaben.ts";

const zahl = (satz: string, feld: string) => Number(new RegExp(`\\b${feld}: (-?\\d+)`).exec(satz)?.[1] ?? NaN);
const lies = <F extends string>(daten: string, felder: F[]) =>
  daten
    .split(/^- /m)
    .slice(1)
    .map((s) => Object.fromEntries(felder.map((f) => [f, zahl(s, f)])) as Record<F, number>);

const hauptgruppen = lies(profile, ["group", "outer"]);
const schalen = lies(schalenDaten, ["ordnungszahl", "aussen", "schalen"]);
const trend = lies(trendDaten, ["ordnungszahl", "schalen"]);
const ionen = lies(ionenDaten, ["aussen", "ladung"]);

/** 67 draws of a pool; the naive one is wrong in at least 70 % and no answer is right in more than 30 %. */
function pruefe<E>(pool: E[], loesung: (e: E) => string | number, naiv: (e: E) => string | number) {
  const gezogen = Array.from({ length: 67 }, (_, seed) => pool[Math.floor((seed * pool.length) / 67)]!);
  expect(gezogen.filter((e) => naiv(e) !== loesung(e)).length).toBeGreaterThanOrEqual(47);
  const anzahl = new Map<string | number, number>();
  for (const e of gezogen) anzahl.set(loesung(e), (anzahl.get(loesung(e)) ?? 0) + 1);
  expect(Math.max(...anzahl.values())).toBeLessThanOrEqual(20);
}

describe("naive solvers", () => {
  it("fail on the outer electrons from the group", () => {
    pruefe(
      hauptgruppen.filter((e) => e.group >= 13),
      (e) => e.outer,
      (e) => naivAusGruppe(e),
    );
  });
  it("fail on the group from the shells", () => {
    pruefe(
      schalen.filter((e) => e.aussen >= 3),
      (e) => e.aussen + 10,
      (e) => naivGruppe(e),
    );
  });
  it("fail on the next element of the same group", () => {
    pruefe(
      schalen.filter((e) => e.ordnungszahl >= 3 && e.ordnungszahl <= 12),
      (e) => e.ordnungszahl + 8,
      (e) => naivNaechster(e),
    );
  });
  it("fail on the order by size", () => {
    const dreier = trend.flatMap((a, i) =>
      trend.slice(i + 1).flatMap((b, j) =>
        trend
          .slice(i + j + 2)
          .map((c) => [a, b, c] as const)
          .filter((d) => d.every((e) => e.schalen === a.schalen)),
      ),
    );
    const namen = (d: readonly { ordnungszahl: number }[]) => d.map((e) => e.ordnungszahl).join(" ");
    pruefe(
      dreier,
      (d) => namen([...d].sort((a, b) => b.ordnungszahl - a.ordnungszahl)),
      (d) => namen(naivGroesse(d)),
    );
  });
  it("fail on the charge of the ion", () => {
    pruefe(
      ionen,
      (e) => e.ladung,
      (e) => naivLadung(e),
    );
  });
  it("fail on the ratio of the ions of a salt", () => {
    // The same conditions as `where` in the page.
    const name = (satz: string) => /name:\s*\{\s*de: ([^,\s]+)/.exec(satz)![1]!;
    const saetze = (daten: string) =>
      daten
        .split(/^- /m)
        .slice(1)
        .map((s) => ({ name: name(s), ladung: zahl(s, "ladung") }));
    const erlaubt: Record<string, string[]> = {
      Lithium: ["Stickstoff", "Sauerstoff"],
      Natrium: ["Phosphor"],
      Magnesium: ["Stickstoff", "Phosphor", "Fluor", "Chlor", "Brom"],
      Calcium: ["Stickstoff", "Phosphor", "Fluor"],
      Aluminium: ["Sauerstoff", "Fluor", "Schwefel"],
    };
    const paare = saetze(metallDaten).flatMap((m) =>
      saetze(ionenDaten)
        .filter((n) => n.ladung < 0 && m.ladung !== -n.ladung && erlaubt[m.name]!.includes(n.name))
        .map((n) => ({ m: m.ladung, n: n.ladung })),
    );
    expect(paare).toHaveLength(14);
    pruefe(paare, (e) => (6 * e.m) / -e.n, naivVerhaeltnis);
  });
});
