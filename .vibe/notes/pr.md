# Offene Punkte für den PR `work` → `main`

## Noch nicht gemacht
- Haltepunkt „Musterseite dem Ersteller zeigen“ (keine Antwort festgehalten). Die nach den Prüfungen überarbeiteten Einstiege
  und die neue Einleitung hat kein neuer Agent als Lernender gelesen.

## Unbelegt / ungeprüft (Details je Kapitel in `.vibe/notes/kapitel1–5.md`)
- Sicherheitsdatenblätter zu Li, Na, K, S sind alt und nicht von der Herstellerseite; kein Datenblatt zu NaCl, Cu, Fe.
- C-02: Abgleich der Zeichen und Demo-Versuche mit SDB/ECHA/RiSU laut Vorlage offen (Chlor ist am SDB Air Liquide geprüft).
- Versuch „Holzkohle in Sauerstoff“ ist ein gezeichnetes Beispiel ohne Protokoll; einzelne Beobachtungen
  (Lithium schwimmt, weißer Feststoff) nicht wörtlich belegt; Rahmengeschichten erfunden.
- Helium „aus einzelnen Atomen“, Daltons Kugeln „um 1800“ und einige verlinkte Wikipedia-Artikel nicht geöffnet.

## Bewusst so
- `stoffe/*`, `teilchen/teilchenmodell` bleiben, bis #418 online ist; `stoffe` steht vorn, weil das Teilchenmodell darauf
  aufbaut. Ein Hinweis `prerequisites-in-order` bleibt: Dalton setzt `teilchenmodell` voraus, das erst in Kapitel
  „Kern und Hülle“ liegt (Reihenfolge laut Issue; ein recap ist dafür nicht erlaubt).
- Selbsteinschätzung: ohne `stoffe` und `teilchenmodell`; 20 Aufgaben, ohne `daltons-atommodell`, `hauptgruppen`,
  `energiestufen`, `trends`.
- Kein eigener Teilchenkasten (Zuordnung mit C-01); `hauptgruppen` behält `PeriodicTable`.
- `index.html` hat ein leeres Icon: volles Chromium fragte `/favicon.ico` an (404 in der Konsole, e2e unzuverlässig).

## Funde an Vorlage, Werkzeug, Komponenten
- Eigene Änderungen an Kopiervorlagen: C-02 `feststoff: gelb`; C-03 Zeilennummern, `{g}` in `texte.hauptgruppe`,
  Props `pfeile`/`texte.pfeilFrage`/`texte.aufloesen`; C-02 Zeichen `ghs06`/`ghs09`, Pfadzahlen auf eine Stelle
  gerundet (Budget 20 kB); C-03 Spalte `minmax(0, 1fr)` (sonst schiebt „mit Nebengruppen“ die Seite auf 656 px; gilt für alle Nutzer
  von C-03).
- Playwright-Chromium der Umgebung (1243) passt nicht zum Projekt (1259): `LERNAPPS_CHROMIUM` setzen.
- Ordnen-Liste bricht bei 320 px Namen mitten im Wort; Generated-Aufgaben ohne eigenen Text für „sonst falsch“.
- Lernlandkarte: nichts geändert.
- `src/main.ts` umgeht zwei Fehler der Vorlage: Ordnen-Liste bricht Wörter bei 320/360 px; Zahlenfeld liest „2+“ nicht.

## Fachprüfung (Chemie, Sicherheit, Bildrechte): behoben bis auf
- Bismut: nur der Gruppentext ist angeglichen („Grenzfall“). `data/elemente.yaml` (geteilt, nicht von Hand ändern) führt Bi
  als `grenzfall`, en.wikipedia nennt es „post-transition metal“: Entscheidung beim Orchestrator.
- Sauerstoff: GHS04 (Druckgas) nicht gezeigt, der Kolbenversuch nutzt keine Druckgasflasche.
- Aluminium-Salze (nur noch mit Sauerstoff/Fluor geübt): Begründung „überwiegend kovalent“ ist Fachwissen, keine Quelle geöffnet.
- Ungeprüft: Lizenzangaben der Commons-Zeichen; Nähe der Profiltexte zum Wikipedia-Wortlaut; die meisten „Wusstest du?“,
  Verbindungen und Verwendungen je Element; `stoffe.yaml` außer Eisen; `elemente.yaml` gegen CIAAW; SDB zu Li, Na, K, S, O₂;
  Kohlemenge 0,1–0,4 g ist überschlagen (ideales Gas), nicht erprobt.
- Neu formuliert und nur an en.wikipedia bzw. de.wikipedia geprüft: Brechweinstein, Astat (Menge ist Schätzung), Radon,
  Radithor, Blei, Polonium (de „hochgiftig“).

## Aus der Prüfung als Kind nicht behoben (kann)
- 15/16: „Prüfen“ ohne Eingabe im Baukasten meldet nichts, „Bringe zuerst … in Reihenfolge“ klingt wie „falsch“: Texte und
  Verhalten der Vorlage.
- 20: Lea (Daltons Atome) bleibt ohne Alter und Fortsetzung: erzählerisch, kein Lernfehler.
- 21: „Worum geht es?“ auf der ersten Seite zeigt die Einleitung der App: Verhalten der Vorlage.
- 22: „Richtige Antwort: 3“ ohne „+“: die Vorlage formatiert Zahlen ohne Vorzeichen.
- 23: Siedetemperaturen Eisen 3070 °C / Kupfer 2595 °C stehen so in de.wikipedia (Quelle im Kopf von `stoffe.yaml`);
  Abgleich mit anderen Tabellen offen (Fachprüfung).

## Lernprüfung (`.vibe/lernpruefung.md`): Funde 1–6 behoben, dazu 7, 9, 12–15, 18, 19; nicht behoben
- 8 (`hauptgruppen` vor seinem Stoff): Umbau über zwei Kapitel, nicht billig; `ahead: schalenmodell` deckt es formal.
- 10: Lücken in den Seiten für #418, dort zu beheben.
- 11 (Kapitelanfang ohne Versuch): Seitenreihenfolge bleibt; der Versuch zur Leitfähigkeit passt nicht zum Ablesen der Karte.
- 16 (Farben auf `symbole-formeln`, alte Namen ungeübt): braucht eine neue Sicht in der geteilten Komponente C-03.
- 17 (allgemeine Rückmeldung bei Auswahl/Zuordnung): je Option eigene Fehlereinträge, nicht billig; Tipp steht bereit.
- 20: Hinweise des Checks bleiben (Seiten für #418, Textlast `periodensystem-lesen`, `atombau`).
- 21: `teilchenarten-zuordnen` umgebaut; `metall-eigenschaft` und `rubidium-vorhersage` bleiben in der Selbsteinschätzung.

## Nachprüfung der Lernprüfung (`.vibe/lernpruefung-nachpruefung.md`)
- Funde 1–6 bestätigt behoben; die sieben „kann später“-Punkte dort sind offen.
