// What the atom magnifier (Atom-Lupe) shows of a neutral atom of the elements 1 to 20: counts, places of the particles
// in the three views and the sentence below the picture. Pure functions, so server and browser draw the same picture.
import { shells } from "./AtomBuilder.ts";

export type Stufe = "kern" | "schalen" | "energie";

export interface Atomdaten {
  symbol: string;
  name: string;
  ordnungszahl: number;
  neutronen: number;
  massenzahl: number;
}

export interface Ort {
  x: number;
  y: number;
}

/** Size of the picture in its own units; the centre of the atom is at its middle. */
export const BREITE = 300;
export const HOEHE = 300;
/** Radius of a proton or neutron and of an electron. */
export const KERNTEIL = 7.5;
export const ELEKTRON = 8;
/** Names of the shells from the inside. */
export const SCHALEN = ["K", "L", "M", "N"];
export const SCHALENRADIEN = [52, 80, 108, 136];
/** Height of the lines n = 1 to 4 in the view of the energy levels: the gaps get smaller going up. */
export const STUFENHOEHEN = [266, 166, 106, 62];
/** Left end of the electrons on a line and the distance between two of them. */
export const STUFE_LINKS = 90;
export const STUFE_ABSTAND = 25;

/** The electrons per shell of a neutral atom, without empty shells: Na gives [2, 8, 1]. Right for 1 to 20 only. */
export function verteilung(ordnungszahl: number): number[] {
  return shells(ordnungszahl).filter((anzahl) => anzahl > 0);
}

const rund = (wert: number): number => Math.round(wert * 10) / 10;

function polar(radius: number, winkel: number): Ort {
  return { x: rund(BREITE / 2 + radius * Math.cos(winkel)), y: rund(HOEHE / 2 + radius * Math.sin(winkel)) };
}

/** Places in a hexagonal packing around the centre, the nearest first. */
function packung(anzahl: number): Ort[] {
  const schritt = 2 * KERNTEIL;
  const plaetze: Ort[] = [];
  for (let reihe = -6; reihe <= 6; reihe++)
    for (let spalte = -6; spalte <= 6; spalte++)
      plaetze.push({ x: (spalte + (reihe % 2 === 0 ? 0 : 0.5)) * schritt, y: reihe * schritt * 0.866 });
  return plaetze
    .sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y) || Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x))
    .slice(0, anzahl)
    .map((each) => ({ x: rund(BREITE / 2 + each.x), y: rund(HOEHE / 2 + each.y) }));
}

/** Protons and neutrons of the nucleus, spread evenly among each other, none on another. */
export function kern(protonen: number, neutronen: number): (Ort & { proton: boolean })[] {
  const alle = protonen + neutronen;
  // the places with the smallest share of the golden ratio get the protons: mixed, and the same every time
  const teil = (i: number) => (i * 0.618034) % 1;
  const protonenPlaetze = new Set(
    Array.from({ length: alle }, (_, i) => i)
      .sort((a, b) => teil(a) - teil(b))
      .slice(0, protonen),
  );
  return packung(alle).map((ort, i) => ({ ...ort, proton: protonenPlaetze.has(i) }));
}

/** Electrons somewhere in the shell around the nucleus, not on rings: shells are not introduced in this view. */
export function huelle(elektronen: number): Ort[] {
  return Array.from({ length: elektronen }, (_, i) =>
    polar(72 + 62 * Math.sqrt((((i * 7) % elektronen) + 0.5) / elektronen), i * 2.39996 - 1.2),
  );
}

/** Electrons on their rings; the top of every ring stays free for the name of the shell. */
export function ringe(ordnungszahl: number): Ort[] {
  return verteilung(ordnungszahl).flatMap((anzahl, schale) =>
    Array.from({ length: anzahl }, (_, i) =>
      polar(SCHALENRADIEN[schale]!, -Math.PI / 2 + ((i + 0.5) * 2 * Math.PI) / anzahl),
    ),
  );
}

/** Electrons on the lines of their energy levels. */
export function niveaus(ordnungszahl: number): Ort[] {
  return verteilung(ordnungszahl).flatMap((anzahl, stufe) =>
    Array.from({ length: anzahl }, (_, i) => ({
      x: STUFE_LINKS + i * STUFE_ABSTAND,
      y: STUFENHOEHEN[stufe]! - ELEKTRON - 2,
    })),
  );
}

/** A count with its noun: "1 Proton", "2 Protonen", "0 Neutronen". A page gives only the words of its views. */
export function zahl(anzahl: number, eins = "", viele = ""): string {
  return `${anzahl} ${anzahl === 1 ? eins : viele}`;
}

export interface Woerter {
  protonEins: string;
  protonViele: string;
  neutronEins: string;
  neutronViele: string;
  elektronEins: string;
  elektronViele: string;
  schaleEins?: string;
  schaleViele?: string;
  stufeEins?: string;
  stufeViele?: string;
  satzKern?: string;
  satzSchalen?: string;
  satzEnergie?: string;
}

/**
 * The sentence below the picture: the template of the view with {name}, {symbol}, {ordnungszahl}, {massenzahl},
 * {protonen}, {neutronen}, {elektronen}, {schalen}, {stufen}, {verteilung}, {hoechste} (number of the outermost shell)
 * and {aussen} (electrons on it).
 */
export function satz(stufe: Stufe, atom: Atomdaten, woerter: Woerter): string {
  const je = verteilung(atom.ordnungszahl);
  const elektronen = (anzahl: number) => zahl(anzahl, woerter.elektronEins, woerter.elektronViele);
  const werte: Record<string, string> = {
    name: atom.name,
    ordnungszahl: String(atom.ordnungszahl),
    massenzahl: String(atom.massenzahl),
    symbol: atom.symbol,
    protonen: zahl(atom.ordnungszahl, woerter.protonEins, woerter.protonViele),
    neutronen: zahl(atom.neutronen, woerter.neutronEins, woerter.neutronViele),
    elektronen: elektronen(atom.ordnungszahl),
    schalen: zahl(je.length, woerter.schaleEins, woerter.schaleViele),
    stufen: zahl(je.length, woerter.stufeEins, woerter.stufeViele),
    verteilung: je.join(", "),
    hoechste: String(je.length),
    aussen: elektronen(je.at(-1) ?? 0),
  };
  const vorlage = { kern: woerter.satzKern, schalen: woerter.satzSchalen, energie: woerter.satzEnergie }[stufe];
  return (vorlage ?? "").replace(/\{(\w+)\}/g, (ganz, name: string) => werte[name] ?? ganz);
}
