# Offene Punkte für den PR `work` → `main`

## Noch nicht gemacht
- Lerncheck der Kapitel 1 und 3–5 (nur die Musterseite ist geprüft), Prüfung als Kind (de, en), Fachprüfung (Chemie,
  Sicherheit, Bildrechte), Prüfung der Lernbarkeit (Nachtrag 3, `model: fable`).

## Unbelegt / ungeprüft (Details je Kapitel in `.vibe/notes/kapitel1–5.md`)
- Sicherheitsdatenblätter zu Li, Na, K, S sind alt und nicht von der Herstellerseite; kein Datenblatt zu NaCl, Cu, Fe.
- C-02: Abgleich der Zeichen und Demo-Versuche mit SDB/ECHA/RiSU laut Vorlage offen; GHS06 fehlt (Chlor: im Text).
- Versuch „Holzkohle in Sauerstoff“ ist ein gezeichnetes Beispiel ohne Protokoll; einzelne Beobachtungen
  (Lithium schwimmt, weißer Feststoff) nicht wörtlich belegt; Rahmengeschichten erfunden.
- Helium „aus einzelnen Atomen“, Daltons Kugeln „um 1800“ und einige verlinkte Wikipedia-Artikel nicht geöffnet.

## Bewusst so
- `stoffe/*`, `teilchen/teilchenmodell` bleiben, bis #418 online ist; `stoffe` steht vorn, weil das Teilchenmodell darauf
  aufbaut. Ein Hinweis `prerequisites-in-order` bleibt: Dalton setzt `teilchenmodell` voraus, das erst in Kapitel
  „Kern und Hülle“ liegt (Reihenfolge laut Issue; ein recap ist dafür nicht erlaubt).
- Selbsteinschätzung: ohne `stoffe` und `teilchenmodell`; 2 Aufgaben je Seite, in der ganzen App 28 (Skill nennt
  höchstens 15–20).
- Kein eigener Teilchenkasten (Zuordnung mit C-01); `hauptgruppen` behält `PeriodicTable`.
- `index.html` hat ein leeres Icon: volles Chromium fragte `/favicon.ico` an (404 in der Konsole, e2e unzuverlässig).

## Funde an Vorlage, Werkzeug, Komponenten
- Eigene Änderungen an Kopiervorlagen: C-02 `feststoff: gelb`; C-03 Zeilennummern, `{g}` in `texte.hauptgruppe`,
  Props `pfeile`/`texte.pfeilFrage`.
- Playwright-Chromium der Umgebung (1243) passt nicht zum Projekt (1259): `LERNAPPS_CHROMIUM` setzen.
- Ordnen-Liste bricht bei 320 px Namen mitten im Wort; Generated-Aufgaben ohne eigenen Text für „sonst falsch“.
- Lernlandkarte: nichts geändert.
