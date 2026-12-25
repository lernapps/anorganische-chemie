# Kapitel 4 „Schalen und Energiestufen“ (Slices 8–10)

Seiten `src/schalen/{ordnungszahl-massenzahl,schalenmodell,energiestufen}.yaml`, Komponente `SchalenBaukasten`,
naive Löser `SchalenAufgaben.ts`, Daten `src/data/{schalen,isotope,ionisierung}.yaml`, drei eigene SVG `schalen-*`.

## Wünsche an den Koordinator

- `app.yaml`: `schalen` ist eingetragen (mit Zustimmung); Endreihenfolge und `sources` (CIAAW, NIST ASD) fehlen.
- `app-content`: neue Kompetenzen und IDs; Glossar jetzt auch Isotop, Schale, Außenelektron, Ionisierungsenergie,
  Energiestufe; Daten aus CIAAW und NIST; `SchalenBaukasten` als Übungsmuster.
- `teilchen/atombau` (Kap. 3): nennt noch `ordnungszahl-und-massenzahl` in `competencies`; definiert Ordnungszahl
  und Massenzahl (hier nur erklärt); sagt „M bis zu 8“ (M fasst 18, bei Elementen 1–20 kommen 8 darauf).
- Ein Versuch mit C-02 fehlt: Als Befund dienen Massenspektrum (Chlor) und Ionisierungsenergien (Natrium), als Bild.

## Abweichungen

- Atom-Lupe zeigt auf der Isotopenseite `isotope.yaml`; die kleine Kugel daneben ist grau (keine Farbe je Symbol).
- Keine Aufgabe „auf welcher Stufe n“: nur drei mögliche Antworten, eine träfe zu oft (§4).

## Unbelegt / ungeprüft

- „Natrium und Kalium reagieren heftig, darum nur die Lehrkraft“: Heftigkeit aus en.wikipedia „Alkali metal“; der
  Satz zur Lehrkraft ist eine Vorsichtsregel, an RiSU nicht nachgeprüft.
- „Elektronen tragen weniger als ein Tausendstel zur Masse bei“: de.wikipedia „Massenzahl“ sagt „weniger als 0,1 %“.
- Die verlinkten de.wikipedia-Artikel „Elektronenkonfiguration“, „Isotop“, „Massenzahl“, „Ionisierungsenergie“ sind
  geöffnet; en „Mass number“ und „Ionization energy“ nur verlinkt, nicht gelesen.
- Lerncheck durch einen frischen Agenten: nicht gemacht (Vor-PR-Prüfung im Plan).

## Funde

- Ordnen-Liste bricht bei 320 px lange Namen mitten im Wort („Siliciu-m“, Plattform).
- AtomLupe: Symbole mit mehr als zwei Zeichen (³⁵Cl) füllen die kleine Kugel bis zum Rand.
- Build schneidet ungenutzte Datenfelder mit Warnung weg (harmlos).
