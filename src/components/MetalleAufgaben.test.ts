import { describe, expect, it } from "vitest";
import daten from "../data/elemente.yaml?raw";
import { naiv } from "./MetalleAufgaben.ts";

const alle = daten
  .split(/^- \{$/m)
  .slice(1)
  .map((satz) => ({
    nummer: Number(/\bnummer: (\d+)/.exec(satz)![1]),
    art: /\bart: \{ de: (\w+)/.exec(satz)![1]!,
  }));

// Dieselben Bedingungen wie `where` in metalle-nichtmetalle.yaml: vier verschiedene Elemente, drei Metalle und genau
// ein Nichtmetall, an zufälliger Stelle genannt. Fester Zufall, damit der Test wiederholbar ist.
let zustand = 1;
const zieh = () => {
  zustand = (zustand * 48271) % 2147483647;
  return alle[zustand % alle.length]!;
};
const aufgabe = () => {
  for (;;) {
    const vier = [zieh(), zieh(), zieh(), zieh()];
    if (new Set(vier).size < 4) continue;
    const nicht = vier.filter((e) => e.art === "nichtmetall");
    if (nicht.length === 1 && vier.filter((e) => e.art === "metall").length === 3) {
      return { vier, loesung: nicht[0]!.nummer };
    }
  }
};

describe("metall-ordnungszahl", () => {
  const gezogen = Array.from({ length: 67 }, aufgabe);

  it("is not solved by the naive solver in at least 70 % of 67 draws", () => {
    expect(gezogen.filter((a) => naiv(a.vier) !== a.loesung).length).toBeGreaterThanOrEqual(47);
  });

  it("has no fixed answer that is right in more than 30 % of 67 draws", () => {
    const anzahl = new Map<number, number>();
    for (const a of gezogen) anzahl.set(a.loesung, (anzahl.get(a.loesung) ?? 0) + 1);
    expect(Math.max(...anzahl.values())).toBeLessThanOrEqual(20);
  });
});
