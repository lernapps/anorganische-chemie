import { describe, expect, it } from "vite-plus/test";
import isotopeDaten from "../data/isotope.yaml?raw";
import ionisierungDaten from "../data/ionisierung.yaml?raw";
import schalenDaten from "../data/schalen.yaml?raw";
import { verteilung } from "./AtomLupe.ts";
import { naivAussen, naivAusEnergien, naivElektronen, naivNeutronen, naivReihenfolge } from "./SchalenAufgaben.ts";

const saetze = (daten: string) => daten.split(/^- \{/m).slice(1);
const zahl = (satz: string, feld: string) => Number(new RegExp(`\\b${feld}: (\\d+)`).exec(satz)?.[1] ?? NaN);
const isotope = saetze(isotopeDaten).map((s) => ({
  ordnungszahl: zahl(s, "ordnungszahl"),
  massenzahl: zahl(s, "massenzahl"),
  neutronen: zahl(s, "neutronen"),
  tabelle: zahl(s, "tabelle"),
}));
const schalen = saetze(schalenDaten).map((s) => ({
  ordnungszahl: zahl(s, "ordnungszahl"),
  schalen: zahl(s, "schalen"),
  aussen: zahl(s, "aussen"),
  k: zahl(s, "k"),
  l: zahl(s, "l"),
  m: zahl(s, "m"),
  n: zahl(s, "n"),
}));
const ionisierung = saetze(ionisierungDaten).map((s) => ({
  ordnungszahl: zahl(s, "ordnungszahl"),
  aussen: zahl(s, "aussen"),
  werte: /de: "([^"]+)"/.exec(s.slice(s.indexOf("werte")))![1]!,
}));

/** 67 draws of a pool; the naive one is wrong in at least 70 % and no answer is right in more than 30 %. */
function pruefe<E>(pool: E[], loesung: (e: E) => string | number, naiv: (e: E) => string | number) {
  const gezogen = Array.from({ length: 67 }, (_, seed) => pool[Math.floor((seed * pool.length) / 67)]!);
  expect(gezogen.filter((e) => naiv(e) !== loesung(e)).length).toBeGreaterThanOrEqual(47);
  const anzahl = new Map<string | number, number>();
  for (const e of gezogen) anzahl.set(loesung(e), (anzahl.get(loesung(e)) ?? 0) + 1);
  expect(Math.max(...anzahl.values())).toBeLessThanOrEqual(20);
}

describe("data", () => {
  it("agrees with the shells of the atom magnifier", () => {
    expect(schalen).toHaveLength(20);
    for (const e of schalen) {
      const je = verteilung(e.ordnungszahl);
      expect([e.k, e.l, e.m, e.n].filter((x) => x > 0)).toEqual(je);
      expect([e.schalen, e.aussen]).toEqual([je.length, je.at(-1)]);
    }
    for (const i of isotope) expect(i.neutronen).toBe(i.massenzahl - i.ordnungszahl);
  });

  it("shows the biggest factor between two ionisation energies after the outer electrons", () => {
    for (const e of ionisierung) {
      const w = e.werte.split(" · ").map((x) => Number(x.replace(",", ".")));
      const faktoren = w.slice(1).map((x, i) => x / w[i]!);
      expect(faktoren.indexOf(Math.max(...faktoren)) + 1).toBe(e.aussen);
    }
  });
});

// The same conditions as `where` in the pages.
describe("generated exercises", () => {
  it("neutrons of an isotope", () => {
    pruefe(
      isotope.filter((i) => i.massenzahl !== i.tabelle && i.massenzahl !== 2 * i.ordnungszahl),
      (i) => i.neutronen,
      naivNeutronen,
    );
  });
  it("electrons of an isotope", () => {
    pruefe(
      isotope.filter((i) => i.massenzahl !== 2 * i.ordnungszahl && i.neutronen > 0),
      (i) => i.ordnungszahl,
      naivElektronen,
    );
  });
  it("outer electrons", () => {
    pruefe(
      schalen.filter((e) => e.ordnungszahl > 2 && e.schalen !== e.aussen),
      (e) => e.aussen,
      naivAussen,
    );
  });
  it("order by outer electrons", () => {
    const tripel = schalen.flatMap((a) =>
      schalen.flatMap((b) =>
        schalen
          .filter((c) => a.aussen < b.aussen && b.aussen < c.aussen)
          .filter((c) => !(a.ordnungszahl < b.ordnungszahl && b.ordnungszahl < c.ordnungszahl))
          .map((c) => [a, b, c]),
      ),
    );
    pruefe(
      tripel,
      (t) => String(t.map((e) => e.ordnungszahl)),
      (t) => String(naivReihenfolge(t).map((e) => e.ordnungszahl)),
    );
  });
  it("outer electrons from ionisation energies", () => {
    pruefe(ionisierung, (e) => e.aussen, naivAusEnergien);
  });
});
