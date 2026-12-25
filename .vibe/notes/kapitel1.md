# Kapitel 1 (formeln): Slices 3, 4, 5

Gebaut: `formeln/wiederholung` (recap elemente-und-verbindungen, massenerhaltung), `formeln/daltons-atommodell`,
`formeln/symbole-formeln` (umgebaut), `formeln/formeln-von-verbindungen`, `components/FormelBaukasten.*`,
`components/FormelAufgaben.*` (naive Löser), `images/zwei-wasser.svg`. C-02 `VersuchAnzeige`: die Fassung aus Kapitel 2
(schon auf `work`) verwendet; `origin/vorgaben` hat inzwischen eine neuere (Stopfen, schwache Lampe, Etikett).

## Wünsche an den Koordinator

- `app.yaml`: Kapitel `formeln` an den Anfang (die Hinweise `prerequisites-in-order` zu Symbolen und Dalton verschwinden so).
- `app-content`, Seiten und Übungs-IDs: `wiederholung` (keine Übung); `daltons-atommodell` (`masse-bleibt`,
  `sauerstoff-atome-vorher`, `waage-nach-verbrennen`, `neue-atome`); `symbole-formeln` (`symbol-zuordnen`,
  `atome-ammoniak`, `atome-methan`, `co-oder-co`, `elemente-zaehlen`); `formeln-von-verbindungen` (`formel-bauen`,
  `atome-in-ammoniak`, `schreibweisen-deuten`, `schwefeldioxid-schreiben`).
- `app-content`: Seiten haben zusätzlich `versuch`/`entdecken`; Glossarwörter Atom, Index, Vorzahl neu (Atom nicht
  noch einmal in Kapitel 3 definieren); `FormelBaukasten`: Formel des gebauten Bildes erst nach „Prüfen“.
- Wenn `teilchen/teilchenmodell` zu #418 geht: `chemie/teilchenmodell` in die Wiederholung aufnehmen und den Link auf
  `daltons-atommodell` ändern.

## Abweichungen

- `chapter.yaml` des Kapitels selbst geändert (neue Seiten, Titel „Atome, Symbole und Formeln“), Plan sah Koordinator vor.
- `symbole-formeln` behält `atome-ammoniak`/`atome-methan` und beide Bausteine (IDs und Adressen bleiben), darum Hinweis
  `one-competency-per-page`.
- Neue Seite heißt `daltons-atommodell`.

## Quellen (2026-12-23 geöffnet)

de.wikipedia.org `John_Dalton` (vier Aussagen des Modells, um 1808), `Massenerhaltungssatz`, `Chemische_Formel`
(Index, Moleküle, Vorzahlen), `Summenformel`, `Elementsymbol`; en.wikipedia.org `Chemical_symbol` (natrium, ferrum,
cuprum, argentum, plumbum). Sauerstoff H270/GHS03: Sicherheitsdatenblatt Air Liquide Austria 097A
(https://at.airliquide.com/statics/2022-09/sauerstoff_verdichtet.pdf). Lernlandkarte `chemie.json`.

## Unbelegt / für den PR

- Der Versuch (Holzkohle in Sauerstoff, Kolben mit Ballon, 121,5 g) ist als Beispiel gezeichnet; kein Versuchsprotokoll
  oder RiSU-Eintrag geöffnet. Er wird nur gezeigt, ohne Mengen und Anleitung. Auftrieb des Ballons vernachlässigt.
- Rahmengeschichten (Grillen, Flaschen „CO“, H₂O₂ in der Apotheke), Natron = NaHCO₃ und Schwefeldioxid = SO₂ nicht
  einzeln nachgeschlagen.
- Lerncheck durch einen frischen Agenten fehlt; selbst im Browser bei 320 px (de, en) angesehen, Aufgaben de gespielt.

## Funde an Vorlage und Werkzeug

- Flow-Maps mit Komma im unzitierten Text ergeben nur „not valid YAML: Map keys must be unique“.
- `table`-Zellen mit Symbolen brauchen `{ de, en }`, obwohl gleich.
