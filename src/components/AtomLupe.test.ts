import { describe, expect, it } from "vite-plus/test";
import {
  BREITE,
  ELEKTRON,
  HOEHE,
  KERNTEIL,
  huelle,
  kern,
  niveaus,
  ringe,
  satz,
  verteilung,
  zahl,
  type Atomdaten,
  type Ort,
  type Woerter,
} from "./AtomLupe.ts";

const ALLE = Array.from({ length: 20 }, (_, i) => i + 1);
/** Neutrons of the most common isotope of the elements 1 to 20, as in data/atome.yaml. */
const NEUTRONEN = [0, 2, 4, 5, 6, 6, 7, 8, 10, 10, 12, 12, 14, 14, 16, 16, 18, 22, 20, 20];

const abstand = (orte: Ort[]) =>
  Math.min(Infinity, ...orte.flatMap((a, i) => orte.slice(i + 1).map((b) => Math.hypot(a.x - b.x, a.y - b.y))));
const drin = (orte: Ort[], radius: number) =>
  orte.every((o) => o.x >= radius && o.x <= BREITE - radius && o.y >= radius && o.y <= HOEHE - radius);

describe("verteilung", () => {
  it("fills 2, 8, 8, then 2", () => {
    expect(verteilung(1)).toEqual([1]);
    expect(verteilung(2)).toEqual([2]);
    expect(verteilung(11)).toEqual([2, 8, 1]);
    expect(verteilung(18)).toEqual([2, 8, 8]);
    expect(verteilung(19)).toEqual([2, 8, 8, 1]);
    expect(verteilung(20)).toEqual([2, 8, 8, 2]);
  });
});

describe("places of the particles", () => {
  it("draws every proton and neutron inside the hull, none on another", () => {
    for (const z of ALLE) {
      const teile = kern(z, NEUTRONEN[z - 1]!);
      expect(teile).toHaveLength(z + NEUTRONEN[z - 1]!);
      expect(teile.filter((each) => each.proton)).toHaveLength(z);
      expect(abstand(teile)).toBeGreaterThanOrEqual(2 * KERNTEIL - 0.2);
      for (const { x, y } of teile) expect(Math.hypot(x - BREITE / 2, y - HOEHE / 2) + KERNTEIL).toBeLessThan(64);
    }
  });

  it("draws every electron in all views, apart and inside the picture", () => {
    for (const z of ALLE)
      for (const orte of [huelle(z), ringe(z), niveaus(z)]) {
        expect(orte).toHaveLength(z);
        expect(abstand(orte)).toBeGreaterThanOrEqual(2 * ELEKTRON);
        expect(drin(orte, ELEKTRON)).toBe(true);
      }
  });

  it("keeps the electrons of the hull off the nucleus", () => {
    for (const z of ALLE)
      for (const { x, y } of huelle(z))
        expect(Math.hypot(x - BREITE / 2, y - HOEHE / 2)).toBeGreaterThan(64 + ELEKTRON);
  });
});

const woerter: Woerter = {
  protonEins: "Proton",
  protonViele: "Protonen",
  neutronEins: "Neutron",
  neutronViele: "Neutronen",
  elektronEins: "Elektron",
  elektronViele: "Elektronen",
  schaleEins: "Schale",
  schaleViele: "Schalen",
  stufeEins: "Energiestufe",
  stufeViele: "Energiestufen",
  satzKern: "{name} ({symbol}): {protonen} und {neutronen} im Kern, {elektronen} in der Hülle.",
  satzSchalen: "{name}: {elektronen} auf {schalen} ({verteilung}).",
  satzEnergie: "{name}: {elektronen} auf {stufen}; auf n = {hoechste}: {aussen}. {fehlt}",
};
const natrium: Atomdaten = { symbol: "Na", name: "Natrium", ordnungszahl: 11, neutronen: 12, massenzahl: 23 };
const wasserstoff: Atomdaten = { symbol: "H", name: "Wasserstoff", ordnungszahl: 1, neutronen: 0, massenzahl: 1 };

describe("sentence", () => {
  it("says what the picture shows, per view", () => {
    expect(satz("kern", natrium, woerter)).toBe(
      "Natrium (Na): 11 Protonen und 12 Neutronen im Kern, 11 Elektronen in der Hülle.",
    );
    expect(satz("schalen", natrium, woerter)).toBe("Natrium: 11 Elektronen auf 3 Schalen (2, 8, 1).");
    expect(satz("energie", natrium, woerter)).toBe(
      "Natrium: 11 Elektronen auf 3 Energiestufen; auf n = 3: 1 Elektron. {fehlt}",
    );
  });

  it("can name atomic and mass number", () => {
    const eigene = { ...woerter, satzKern: "{ordnungszahl} / {massenzahl}" };
    expect(satz("kern", natrium, eigene)).toBe("11 / 23");
  });

  it("uses the singular for one and the plural for none", () => {
    expect(satz("kern", wasserstoff, woerter)).toBe(
      "Wasserstoff (H): 1 Proton und 0 Neutronen im Kern, 1 Elektron in der Hülle.",
    );
    expect(satz("schalen", wasserstoff, woerter)).toBe("Wasserstoff: 1 Elektron auf 1 Schale (1).");
    expect(zahl(2, "shell", "shells")).toBe("2 shells");
  });
});
