// Naive Löser der generierten Aufgaben der Teilchen-Seiten (epic/regeln.md §4): Wer die Seite nicht kennt, nimmt eine
// Zahl aus der Aufgabe (Massenzahl oder Ordnungszahl statt Neutronen; Protonen oder Elektronen statt Ladung).
export const naivNeutronen = (e: { massenzahl: number; ordnungszahl: number }): number => e.ordnungszahl;

export const naivLadung = (t: { p: number; n: number }): number => t.p;
