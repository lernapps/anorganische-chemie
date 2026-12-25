// Naive Löser der generierten Ableseaufgaben auf periodensystem-lesen (epic/regeln.md §4): Wer die Seite nicht kennt,
// nimmt die Zahl, die am nächsten liegt (Ordnungszahl statt Atommasse, Gruppennummer statt Hauptgruppe).
export interface Element {
  nummer: number;
  gruppe: number;
}

export type Aufgabe = "atommasse-ablesen" | "hauptgruppe-ablesen";

export const naiv = (aufgabe: Aufgabe, e: Element): number => (aufgabe === "atommasse-ablesen" ? e.nummer : e.gruppe);
