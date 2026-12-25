import { describe, expect, it } from "vitest";
import daten from "../data/elemente.yaml?raw";
import { naiv, type Aufgabe } from "./PeriodensystemAufgaben.ts";

const zahl = (satz: string, feld: string) => Number(new RegExp(`\\b${feld}: ([0-9.]+)`).exec(satz)?.[1] ?? NaN);
const alle = daten
  .split(/^- \{$/m)
  .slice(1)
  .map((satz) => ({
    nummer: zahl(satz, "nummer"),
    periode: zahl(satz, "periode"),
    gruppe: zahl(satz, "gruppe"),
    hauptgruppe: zahl(satz, "hauptgruppe"),
    masse: zahl(satz, "masse"),
  }));

// Dieselben Bedingungen wie `where` in periodensystem-lesen.yaml.
const fragen: Record<Aufgabe, { pool: typeof alle; loesung: (e: (typeof alle)[number]) => number }> = {
  "atommasse-ablesen": {
    pool: alle.filter(
      (e) =>
        (e.gruppe <= 2 || e.gruppe >= 13) &&
        e.nummer > 1 &&
        e.nummer <= 54 &&
        Math.round(e.masse * 10) !== Math.round(e.masse) * 10,
    ),
    loesung: (e) => Math.round(e.masse * 10) / 10,
  },
  "hauptgruppe-ablesen": {
    pool: alle.filter((e) => e.gruppe >= 13 && e.nummer <= 54 && e.periode !== e.hauptgruppe),
    loesung: (e) => e.hauptgruppe,
  },
};

describe.each(Object.keys(fragen) as Aufgabe[])("%s", (aufgabe) => {
  const { pool, loesung } = fragen[aufgabe];
  const gezogen = Array.from({ length: 67 }, (_, seed) => pool[(seed * 7) % pool.length]!);

  it("is not solved by the naive solver in at least 70 % of 67 draws", () => {
    const falsch = gezogen.filter((e) => Math.abs(naiv(aufgabe, e) - loesung(e)) > 0.05);
    expect(falsch.length).toBeGreaterThanOrEqual(47);
  });

  it("has no fixed answer that is right in more than 30 % of 67 draws", () => {
    const anzahl = new Map<number, number>();
    for (const e of gezogen) anzahl.set(loesung(e), (anzahl.get(loesung(e)) ?? 0) + 1);
    expect(Math.max(...anzahl.values())).toBeLessThanOrEqual(20);
  });
});
