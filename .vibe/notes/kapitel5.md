# Kapitel 5 „Das Periodensystem erklärt“ (Slices 11–14)

Seiten: `src/periodensystem/hauptgruppen.yaml` (Slice 11, Adresse und IDs bleiben),
`src/erklaert/{periodensystem-und-atombau,trends,reaktionen}.yaml`. Naive Löser `ErklaertAufgaben.ts`, Daten
`src/data/{trendreihe,ionen,metallionen}.yaml`, eigene SVG `erklaert-natrium-chlor.svg`. `app.yaml`: nur `erklaert` in
`chapters` ergänzt.

## C-03 geändert (Kopiervorlage nachziehen)

- Neue optionale Prop `pfeile: { name, rechts, unten }[]` und `texte.pfeilFrage` (Auswahl bei mehreren Trends). Ohne
  `pfeile` sieht die Karte aus wie vorher.

## Wünsche an den Koordinator

- `app.yaml`: Endreihenfolge; `app-content`: neue Kompetenzen, Übungs-IDs, Glossar „Edelgasregel“, `pfeile` bei C-03.
- „Ion“ ist auf `reaktionen` im Text erklärt, ohne Glossareintrag: der gehört zu Kapitel 3. Der Inhaltsleitfaden sagt
  noch, „Ion“ zu vermeiden.

## Abweichungen

- `hauptgruppen` behält `PeriodicTable` (Steckbriefe mit Schalen und Gruppennamen, die C-03 nicht zeigt), nicht C-03.
- `hauptgruppen` hat keinen eigenen Versuch; der Versuch zum Kapitel (Alkalimetalle) steht auf
  `periodensystem-und-atombau`.
- Halogene: Versuch ist nur Natrium mit Chlor; der Halogen-Trend steht als Regel ohne Versuch.
- C-02 zeigt weder gasförmiges Chlor noch die violette Flamme; beides steht im Satz.
- Elektronegativität wird nicht verwendet (gehört zur Bindung).

## Quellen (geöffnet am 2026-12-23)

- de.wikipedia: Alkalimetalle, Kalium, Halogene, Atomradius, Edelgasregel, Natrium. en.wikipedia: Alkali metal, Halogen,
  Periodic trends, Octet rule, Potassium, Sodium.
- Gefahren: Natrium H260, H314, EUH014 (SDB Carl Roth 2013); Lithium und Kalium: heftig mit Wasser, entzündbare Gase,
  verätzend (SDB 2005); Kopien unter https://www.bl.physik.uni-muenchen.de/tandem/asi/sdb/ (natrium, lithium,
  kalium .pdf). Chlor H270, H280, H315, H319, H330, H335 (SDB Air Liquide, Ausgabe 5.01).
- KMK RiSU, Stand 21.09.2023: keine Schülerversuche mit Natrium und Kalium; Chlor im Abzug; Schutzscheibe.

## Unbelegt / für den PR

- Die SDB zu Lithium, Natrium, Kalium sind alt und nicht von der Herstellerseite. Schutzbrille beim Chlorversuch:
  allgemein.
- Versuchsbeobachtungen „Lithium schwimmt“, „weißer Feststoff“, Aussehen des Natriums: nicht wörtlich belegt.
- Chlor „kann töten“ nach H330. C-02 hat kein Zeichen GHS06; der Abzug-Text nennt die Gefahr.
- Verlinkt, aber nicht geöffnet: de „Periodensystem“ (HTTP 429), en „Periodic table“, „Ionization energy“.
- Lerncheck durch einen frischen Agenten: nicht gemacht.

## Funde

- Platzhalter können nicht indizieren (`{{e[0].name}}`): drei Einzel-`pick` statt `pick: 3`.
- Build bricht ab, wenn ein `mistakes`-Wert bei einem Seed gleich der Antwort ist.
- Ordnen-Liste bricht bei 320 px Namen mitten im Wort („Phos-phor“, Plattform).
