// Naive solvers of the generated exercises of the chapter "erklaert" and of the main groups page (epic/regeln.md §4):
// what somebody answers who has not read the pages.

/** Outer electrons of an element in a group from 13 to 18: the group number itself. */
export const naivAusGruppe = (e: { group: number }): number => e.group;
/** Group of an atom from its shells: the number of outer electrons. */
export const naivGruppe = (e: { aussen: number }): number => e.aussen;
/** Atomic number of the next element with the same outer electrons: the next number. */
export const naivNaechster = (e: { ordnungszahl: number }): number => e.ordnungszahl + 1;
/** Order by size of the atom: by atomic number, the smallest first. */
export const naivGroesse = <E extends { ordnungszahl: number }>(e: readonly E[]): E[] =>
  [...e].sort((a, b) => a.ordnungszahl - b.ordnungszahl);
/** Charge of the ion: the number of outer electrons. */
export const naivLadung = (e: { aussen: number }): number => e.aussen;
/** Non-metal ions per 6 metal ions: one for each, without looking at the charges. */
export const naivVerhaeltnis = (): number => 6;
