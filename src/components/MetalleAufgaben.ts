// Naiver Löser der generierten Aufgabe auf metalle-nichtmetalle (epic/regeln.md §4): Wer die Karte nicht liest, nimmt
// die Ordnungszahl des zuerst genannten Elements.
export interface Element {
  nummer: number;
}

export const naiv = (genannt: readonly Element[]): number => genannt[0]!.nummer;
