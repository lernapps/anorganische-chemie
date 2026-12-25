// Naive solvers of the generated exercises of the chapter "schalen" (epic/regeln.md §4): what somebody answers who has
// not read the pages. Each takes the nearest number of the task or of the periodic table.
export interface Isotop {
  ordnungszahl: number;
  massenzahl: number;
  tabelle: number;
}

/** Neutrons: rounded atomic mass from the map minus the atomic number, the same for all isotopes. */
export const naivNeutronen = (i: Isotop): number => i.tabelle - i.ordnungszahl;
/** Electrons: the number that stands in the name of the isotope. */
export const naivElektronen = (i: Isotop): number => i.massenzahl;
/** Outer electrons: all electrons of the atom. */
export const naivAussen = (e: { ordnungszahl: number }): number => e.ordnungszahl;
/** Order by outer electrons: by atomic number. */
export const naivReihenfolge = <E extends { ordnungszahl: number }>(e: readonly E[]): E[] =>
  [...e].sort((a, b) => a.ordnungszahl - b.ordnungszahl);
/** Outer electrons from a list of ionisation energies: one for every value of the list. */
export const naivAusEnergien = (e: { werte: string }): number => e.werte.split("·").length;
