# Lernprüfung: Atome und Periodensystem (#420)

Stand: `origin/work` bei `59565a7b`, geprüft am 2026-12-23 von einem Agenten (Fable 5.2), der an der App nicht mitgebaut hat.
Vorgehen: App im Browser (Chromium über Playwright, 360 px) Kapitel für Kapitel durchgegangen, jede Seite gelesen, jede
Übung mindestens einmal bearbeitet, je Kapitel mehrere absichtlich falsch. Erst danach die Quelldateien gelesen.
Am Code wurde nichts geändert. `lernapps check` läuft ohne Fehler durch (9 Hinweise, siehe Fund 20).

## Urteil je Kapitel

| Kapitel | Urteil |
|---|---|
| `stoffe` (2 Seiten, gehen an #418) | **Schwach.** Kein Versuch, kein Bild, zwei triviale Übungen. Vier Lernziele der Karte auf einer Seite, davon zwei nur zum Teil erklärt. Lohnt nur das Nötigste, weil die Seiten umziehen. |
| `formeln` | **Gut.** Versuch mit Waage, dann Modell, dann Formel. Rückmeldungen nennen den Denkfehler. Der Schluss ist mittel, nicht schwer. |
| `periodensystem` | **Gemischt.** `periodensystem-lesen` und `metalle-nichtmetalle` sind gut. `hauptgruppen` fällt ab: kein Befund, fünf neue Fachwörter in einem Absatz, fast nur Ablesen, ein Lernziel fehlt, eine Rückmeldung verrät die Lösung. |
| `teilchen` | **Gut ab `atombau`.** `teilchenmodell` (geht an #418) beginnt trivial. `atombau` übt die Bausteine selbst nicht und endet leichter, als es beginnt. `atome-ionen-molekuele` ist die beste Seite des Kapitels. |
| `schalen` | **Gut.** Jede Seite beginnt mit einem Befund, den das alte Modell nicht erklärt. Steigt sauber an, endet schwer. Typische Fehler sind zum Teil nicht erkannt. |
| `erklaert` | **Gut, mit einem Fehler in der Methode.** Vorhersage und Versuch tragen. Auf `trends` klappt die Vorhersage nur bei der ersten Eigenschaft. Die schwersten Aufgaben der App haben die schwächsten Rückmeldungen. |

Englisch: vollständig, gut lesbar, Zahlen in allen 1579 Textpaaren gleich (eine harmlose Abweichung). Keine Klassenstufe
in den Texten gefunden.

## Tabelle 1: Lernziel, Erklärung, Übung

„Ich kann …“ aus `https://lernapps.net/apps/map/chemie.json`, gekürzt.

| Lernziel (iCan) | wo erklärt | wo geübt | Lücke |
|---|---|---|---|
| Stoffe an Farbe, Geruch, Härte, Dichte beschreiben | `stoffe/stoffeigenschaften`: nur Zustand, Schmelz- und Siedetemperatur | nirgends | **verlangt, nie erklärt, nie geübt** (→ #418) |
| Aggregatzustände und Übergänge (schmelzen, erstarren, verdampfen, kondensieren, sublimieren) benennen | Regel, Merkhilfe: nur schmelzen und sieden | `zustand-bestimmen` | erstarren, kondensieren, sublimieren **fehlen ganz** (→ #418) |
| Schmelz- und Siedetemperatur ablesen und deuten | Tabelle, Merkhilfe, Beispiel | `zustand-bestimmen`, `siedetemperatur-ordnen`, `stoff-erkennen`, `thermometer-fluessigkeit` | keine |
| Stoff an Eigenschaften erkennen, auf Verwendung schließen | Warum (ein Satz) | `stoff-erkennen`, `kupfer-kabel`, `thermometer-fluessigkeit` | `kupfer-kabel` verlangt Leitfähigkeit, die die Seite nie erklärt |
| Reinstoffe und Gemische unterscheiden | `reinstoffe-gemische` Regel, Tabelle, Beispiel | `gemische-finden`, `salzwasser-reinstoff`, `sand-salz-trennen` | Trennen ist mit einem Satz erklärt, aber Ordnungsaufgabe; „Messing“ nie erklärt |
| Daltons Atommodell: Atome, Neugruppieren | `formeln/daltons-atommodell` Versuch, Regel, Modellbild | `masse-bleibt`, `sauerstoff-atome-vorher`, `waage-nach-verbrennen`, `neue-atome` | keine |
| Elemente mit Symbol benennen und schreiben | `symbole-formeln` Karte, Regel, Tabelle alter Namen | `symbol-zuordnen`, `co-oder-co` | Schreiben nie verlangt. Fe, Cu, Ag stehen in der Tabelle, kommen in keiner Übung vor (Übung zieht nur Hauptgruppen). |
| Formeln lesen und schreiben, Atome zählen | `symbole-formeln`, `formeln-von-verbindungen` | `atome-ammoniak`, `atome-methan`, `elemente-zaehlen`, `formel-bauen`, `atome-in-ammoniak`, `schreibweisen-deuten`, `schwefeldioxid-schreiben`, `sauerstoff-im-gemisch` | keine |
| Element finden; Ordnungszahl, Symbol, Periode, Gruppe ablesen | `periodensystem-lesen` | sechs Übungen | Atommasse wird zusätzlich geübt (in Ordnung) |
| Die acht Hauptgruppen **nennen** und ihre Außenelektronen sagen | `hauptgruppen`: Namen nur in der Legende der Karte | Außenelektronen: `aussenelektronen-finden`, `aussen-aus-gruppe` | **Namen der Gruppen nie geübt**, in keinem Text erklärt. Später gebraucht: „Alkalimetalle“, „Halogene“, „Edelgase“. |
| Metalle, Nichtmetalle, Grenzfälle an Eigenschaften und Platz erkennen | `metalle-nichtmetalle` Versuch, Steckbriefe, Karte | sieben Übungen | keine |
| Teilchenmodell beschreiben, sagen, was es erklärt **und was nicht** | `teilchenmodell` Regel, Tabelle | `zustand-beschreibung`, `wasser-fliesst`, `teilchen-groesser` | Grenzen des Modells weder erklärt noch geübt (→ #418) |
| Zustände und Übergänge mit Teilchen erklären | `teilchenmodell` (Übergänge: ein Absatz) | `wasser-fliesst` | Übergänge erklärt, nicht geübt (→ #418) |
| Sagen, aus welchen Teilchen ein Atom besteht | `atombau` Regel, Tabelle Ort und Ladung | nur mittelbar in `atom-bauen` | **Ort und Ladung der Bausteine erklärt, nie gefragt.** Die Seite übt stattdessen schon das nächste Lernziel. |
| Atome, Ionen, Moleküle unterscheiden | `atome-ionen-molekuele` | fünf Übungen | keine |
| Mit Ordnungs- und Massenzahl Protonen, Neutronen, Elektronen bestimmen | `atombau` (schon dort), `ordnungszahl-massenzahl` | `atom-bauen`, `neutronen-berechnen`, `isotop-neutronen`, `isotop-elektronen`, `isotop-erkennen`, `atommasse-durchschnitt` | doppelt: `neutronen-berechnen` und `isotop-neutronen` sind fast dieselbe Aufgabe |
| Elektronen auf Schalen verteilen | `schalenmodell` | `schalen-bauen`, `aussenelektronen-zaehlen`, `aussenelektronen-ordnen`, `gleiche-aussenschale` | keine |
| Energiestufen und Außenelektronen beschreiben | `energiestufen` | `sprung-lesen`, `sprung-erklaeren`, `am-leichtesten` | nur drei Übungen |
| Platz im Periodensystem mit dem Atombau begründen | `periodensystem-und-atombau` | fünf Übungen | keine |
| Eigenschaften in Gruppe und Periode vergleichen, Trends erklären | `trends` | fünf Übungen | „abschirmen“ unerklärt |
| Mit Außenelektronen vorhersagen, wie ein Atom reagiert | `reaktionen` | fünf Übungen | „Nitrid-Ionen“, „Phosphid-Ionen“ unerklärt |

## Tabelle 2: Schwierigkeit in der Reihenfolge der App

| Seite | Übung | Stufe | Begründung |
|---|---|---|---|
| stoffeigenschaften | `zustand-bestimmen` | trivial bis leicht | Bei 7 von 9 Stoffen (Kupfer, Eisen, Wasser, Sauerstoff …) reicht Alltagswissen; nur Ethanol und Quecksilber brauchen die Tabelle. |
| | `siedetemperatur-ordnen` | leicht | Drei Werte aus der Tabelle vergleichen, negative Zahlen dabei. |
| | `kupfer-kabel` | **trivial** | Alltagswissen, zwei abwegige Ablenker; die Seite erklärt Leitfähigkeit nicht. |
| | `stoff-erkennen` | leicht | Zwei Werte in der Tabelle suchen: Ablesen. |
| | `thermometer-fluessigkeit` | mittel | Neue Lage (−80 °C), Schmelztemperatur muss gedeutet werden. |
| reinstoffe-gemische | `gemische-finden` | leicht | Messing und Mineralwasser verlangen Wissen, das die Seite nicht gibt. |
| | `salzwasser-reinstoff` | trivial bis leicht | Der Name sagt es; ratbar zu 50 %. |
| | `sand-salz-trennen` | mittel | Vier Schritte planen; Filtern und Verdampfen stehen nur in einem Halbsatz. |
| daltons-atommodell | `masse-bleibt` | leicht | Wiedererkennen, Ablenker sind echte Fehlvorstellungen. |
| | `sauerstoff-atome-vorher` | mittel | Rückwärts schließen, ein Rechenschritt. |
| | `waage-nach-verbrennen` | leicht | Die Antwort ist die gegebene Zahl; der Gedanke ist aber genau das Lernziel. |
| | `neue-atome` | leicht | Wahr-falsch, wörtlich aus der Regel. **Seite endet leichter als ihre Mitte.** |
| symbole-formeln | `symbol-zuordnen` | leicht | Nachschlagen auf der Karte, vier Paare. |
| | `atome-ammoniak` | leicht | Einen Index lesen. |
| | `atome-methan` | leicht bis mittel | Drei Indizes addieren, S ohne Index. |
| | `co-oder-co` | mittel | Regel auf ein neues Zeichen (Cs) anwenden. |
| | `elemente-zaehlen` | mittel | Sorten statt Atome, zweibuchstabiges Symbol. |
| formeln-von-verbindungen | `formel-bauen` | mittel | Vorzahl und Index getrennt einstellen. |
| | `atome-in-ammoniak` | leicht bis mittel | Vorzahl mal Atome je Teilchen. |
| | `schreibweisen-deuten` | mittel | Vier ähnliche Schreibweisen unterscheiden. |
| | `schwefeldioxid-schreiben` | leicht | Umkehrfrage, aber vier Optionen. |
| | `sauerstoff-im-gemisch` | mittel | Zwei Stoffe, zwei Schritte. **Kapitelschluss ohne schwere Aufgabe** (kein Begründen). |
| periodensystem-lesen | `element-finden` | leicht | Symbol zum Namen finden, braucht die große Karte. |
| | `ordnungszahl-finden` | leicht | Zahl im Feld suchen. |
| | `periode-hauptgruppe-finden` | leicht bis mittel | Zeile und Spalte kreuzen. |
| | `periode-bedeutung` | mittel | Periode gegen Gruppe abgrenzen, Ablenker sind die typische Verwechslung. |
| | `atommasse-ablesen` | leicht | Ablesen und runden. |
| | `hauptgruppe-ablesen` | leicht | Ablesen. Seite endet mit Ablesen, das Kapitel aber nicht. |
| hauptgruppen | `hauptgruppe-finden` | **trivial** | Die Spalte unter der römischen Zahl antippen; die Kopfzeile zeigt sie. |
| | `aussenelektronen-finden` | trivial bis leicht | Zahl n = Spalte n; nur Helium ist eine Falle. |
| | `platz-finden` | leicht | **Dieselbe Aufgabenart wie `periode-hauptgruppe-finden` eine Seite vorher.** |
| | `hauptgruppe-brom` | trivial bis leicht | 17 − 10. |
| | `aussen-aus-gruppe` | leicht | Wieder Gruppe − 10. **Seite ohne Aufgabe über „leicht“.** |
| metalle-nichtmetalle | `versuch-beobachtung` | mittel | Beobachtung von Deutung trennen. |
| | `art-finden` | leicht | Art und Periode auf der Karte kreuzen. |
| | `metalle-fest` | leicht | Quecksilber steht wörtlich in der Regel. |
| | `metall-eigenschaft` | mittel | Mehrere Eigenschaften abwägen, Graphit als Falle. |
| | `bor-halbmetall` | leicht bis mittel | Glanz reicht nicht; ratbar. |
| | `metall-ordnungszahl` | mittel | Vier Elemente mit Nebengruppen suchen, dann ablesen. |
| | `unbekanntes-metall` | mittel bis schwer | Vom Platz auf den Stoff schließen, zwei richtige Antworten. Guter Kapitelschluss. |
| teilchenmodell | `zustand-beschreibung` | **trivial** | Die Tabelle direkt darüber, fast wörtlich. |
| | `wasser-fliesst` | leicht | Dieselben drei Sätze noch einmal. |
| | `teilchen-groesser` | leicht bis mittel | Echte Fehlvorstellung, aber wahr-falsch. |
| atombau | `leitfaehigkeit-beobachtung` | mittel | Beobachtung von Erklärung trennen. |
| | `atom-bauen` | mittel | Drei Zahlen aus Ordnungs- und Massenzahl. |
| | `neutronen-berechnen` | leicht | Beide Zahlen gegeben, eine Subtraktion. **Sprung nach unten am Seitenende.** |
| atome-ionen-molekuele | `teilchenarten-zuordnen` | trivial bis leicht | K⁺ → „positiv geladenes Ion“ liest man am Zeichen ab. |
| | `ladung-bestimmen` | leicht bis mittel | Protonen minus Elektronen, Vorzeichen. |
| | `kochsalz-teilchen` | mittel | Formel eines Salzes richtig deuten. |
| | `trockenes-salz` | mittel | Begründen mit dem Bild. |
| | `wann-leuchtet` | schwer | Vier neue Lagen, Schmelze kam nicht vor. Guter Kapitelschluss. |
| ordnungszahl-massenzahl | `isotop-neutronen` | leicht bis mittel | Ordnungszahl nachschlagen, abziehen. |
| | `isotop-elektronen` | mittel | Massenzahl ist die Falle. |
| | `isotop-erkennen` | mittel | Vier Zahlenpaare prüfen. |
| | `atommasse-durchschnitt` | mittel bis schwer | Begründen, gute Ablenker. |
| schalenmodell | `schalen-bauen` | mittel | Verteilen nach Regel, Kalium und Calcium als Falle. |
| | `aussenelektronen-zaehlen` | mittel | Verteilen im Kopf. |
| | `aussenelektronen-ordnen` | mittel bis schwer | Dreimal verteilen, dann ordnen. |
| | `gleiche-aussenschale` | mittel | Begründen. |
| energiestufen | `sprung-lesen` | mittel bis schwer | Verhältnisse in acht Werten suchen. |
| | `sprung-erklaeren` | mittel | Begründen. |
| | `am-leichtesten` | schwer | Zwei Schlüsse aus zwei Zahlenreihen. Guter Kapitelschluss. |
| periodensystem-und-atombau | `gruppe-aus-schalen` | mittel | Außenelektronen zählen, dann + 10. Für einen Kapitelanfang eher hoch, aber Stoff ist bekannt. |
| | `naechstes-in-gruppe` | mittel | Spalte halten, Zeile wechseln, ablesen. |
| | `helium-platz` | mittel | Begründen. |
| | `rubidium-vorhersage` | leicht bis mittel | Trend fortsetzen; ein Ablenker abwegig. |
| | `strontium-platz` | schwer | Fünf Aussagen, drei richtig, neues Element. |
| trends | `groesse-ordnen` | mittel | Richtung des Trends anwenden. |
| | `ionisierung-gruppe` | mittel | Begründung wählen. |
| | `halogen-heftig` | mittel bis schwer | Umgekehrter Trend bei Nichtmetallen. |
| | `metall-staerkste` | schwer | Zwei Richtungen zugleich. |
| | `caesium-vorhersage` | schwer | Fünf Aussagen, neues Element. |
| reaktionen | `ionenladung` | mittel | Außenelektronen, Richtung, Vorzeichen. |
| | `kalium-brom` | mittel | Zwei Ladungen, Verhältnis 1:1. |
| | `edelgas-traege` | leicht | Wiedererkennen; kleiner Rückschritt in der Reihe. |
| | `salz-verhaeltnis` | schwer | Zwei Ladungen, dann Verhältnis hochrechnen. Schwerste Aufgabe der App. |
| | `oxid-begruenden` | mittel bis schwer | Begründen an zwei Formeln. Guter Schluss. |

Über der Zielstufe: keine Aufgabe in den Kapiteln für 9-10. Im Kapitel `periodensystem` (7-8) verlangt `hauptgruppen`
Schalen und Außenelektronen, die erst zwei Kapitel später kommen (Fund 8).

## Funde: muss vor dem Merge

**1. Rückmeldung nennt die Lösung.** `src/periodensystem/hauptgruppen.yaml:354` (`hauptgruppe-finden`), Logik
`src/components/ElementFinder.ts:273`. Beleg: Bor und Aluminium bei Hauptgruppe V markiert → „Zu viel markiert: Bor,
Aluminium. Es fehlen: Stickstoff, Phosphor, Arsen, Antimon, Bismut.“ Regeln 4: „nie das Ergebnis“. Vorschlag: nur Zahlen
und Weg („2 gehören nicht dazu, 5 fehlen noch. Schau auf die römische Zahl über der Spalte.“).

**2. Triviale Aufgaben** (Regeln 4: „Keine trivialen Aufgaben“).
- `src/stoffe/stoffeigenschaften.yaml:190` `kupfer-kabel`: Alltagswissen, Ablenker „Kupfer ist bei Zimmertemperatur
  flüssig“. Vorschlag: zwei Stoffe mit Werten aus der Tabelle für einen Zweck vergleichen, oder streichen.
- `src/periodensystem/hauptgruppen.yaml:344` `hauptgruppe-finden`: Spalte unter der römischen Zahl antippen. Vorschlag:
  nach dem Namen der Gruppe fragen („Tippe auf alle Halogene“) und die römischen Zahlen in dieser Aufgabe weglassen.
  Das schließt zugleich Fund 4.
- `src/periodensystem/hauptgruppen.yaml:511` `platz-finden`: gleiche Aufgabenart wie
  `periodensystem-lesen.yaml:269`. Vorschlag: ersetzen (siehe Fund 4); die ID nicht wiederverwenden.
- `hauptgruppen.yaml:549` `hauptgruppe-brom` und `aussen-aus-gruppe` prüfen zweimal „Gruppe − 10“. Vorschlag: eine
  davon zur Umkehrfrage oder zur Begründung machen („Zwei Elemente haben 6 Außenelektronen. Was folgt für ihre Plätze?“).
- `src/teilchen/teilchenmodell.yaml:126` `zustand-beschreibung`: Tabelle wörtlich. Vorschlag: Beschreibungen mit
  anderen Worten oder an Beobachtungen binden („lässt sich nicht zusammendrücken, nimmt die Form des Glases an“).
- `src/teilchen/atome-ionen-molekuele.yaml:174` `teilchenarten-zuordnen`: Ladung steht im Zeichen. Vorschlag: Teilchen
  über Protonen, Elektronen und Zahl der Atome beschreiben statt mit fertigem Zeichen (zum Beispiel „1 Kern, 19
  Protonen, 18 Elektronen“). Die Übung steht auch in der Selbsteinschätzung.

**3. Falscher Tipp.** `src/periodensystem/metalle-nichtmetalle.yaml:422` (`bor-halbmetall`): Die Aussage handelt von
Silicium, der Tipp sagt „Suche Bor auf der Karte“. Vorschlag: „Suche Silicium …“.

**4. Lernziel „die acht Hauptgruppen nennen“ wird nie geübt.** `src/periodensystem/hauptgruppen.yaml`. Die Namen
stehen nur in der Legende der Karte, kein Text erklärt sie, keine Übung fragt sie. Spätere Seiten setzen sie voraus:
`trends` („Darum reagieren die Alkalimetalle nach unten heftiger“, ohne Erklärung), `periodensystem-und-atombau`
und `reaktionen` („Edelgase“). Vorschlag: zwei Sätze in die Regel (Alkalimetalle, Halogene, Edelgase mit je einem
Beispiel), eine Zuordnung Gruppe ↔ Name ↔ Beispiel, „Edelgas“, „Alkalimetall“, „Halogen“ ins Glossar.

**5. Vorhersage auf `trends` klappt nur einmal.** `src/components/PeriodensystemAnzeige.vue:81` und `:207`:
`aufgeloest` wird beim Wechsel der Eigenschaft nicht zurückgesetzt. Beleg im Browser: „Auflösen“ bei „Größe des
Atoms“ getippt, dann „Metalleigenschaften“ gewählt → beide Sätze stehen sofort da, der Knopf ist weg. Der Text der
Seite verlangt „Überlege zuerst selbst“. Vorschlag: beim Wechsel wieder verdecken.

**6. Die schwersten Aufgaben erkennen den typischen Fehler nicht.** Die Rückmeldung lautet dann nur „Lies dazu noch
einmal auf dieser Seite nach.“, und „Lösung“ zeigt nur die Zahl, weil `steps` fehlen.
- `src/erklaert/reaktionen.yaml:300` `salz-verhaeltnis`: Magnesium und Brom, Antwort „6“ (1:1 angenommen) → generisch.
  Nur „Ladungen vertauscht“ ist erkannt. Vorschlag: `mistakes` für `6` und für `m.ladung`, dazu `steps` mit Ladungen und
  Ausgleich.
- `src/erklaert/trends.yaml:201` `groesse-ordnen`: umgekehrte Reihenfolge (Fehlvorstellung „mehr Elektronen, also
  größer“) → generisch. Vorschlag: `mistake` für `map(sortBy(...))` mit „Mehr Protonen ziehen die Hülle zusammen“.
- `src/erklaert/reaktionen.yaml:198` `ionenladung`: Sauerstoff, Antwort „5“ oder „3“ im Browser → generisch;
  laut Quelle ist nur das vertauschte Vorzeichen erkannt, also auch „6“ (die Außenelektronen) nicht. Vorschlag:
  `mistakes` für `e.aussen` und für `8 - e.aussen` bei Metallen.
- `src/schalen/schalenmodell.yaml:213` `aussenelektronen-zaehlen`: Kalium → „9“ (M-Schale weiter gefüllt). Genau diesen
  Fehler nennt die Seite selbst, die Aufgabe erkennt ihn nicht. Vorschlag: `mistake` für `e.ordnungszahl - 10` bei
  Kalium und Calcium.

## Funde: kann später

**7. Generierte Aufgaben ohne Lösungsweg.** Ohne `steps` zeigt „Lösung“ nur „Richtige Antwort: …“. Betrifft:
`sauerstoff-atome-vorher`, `waage-nach-verbrennen`, `atome-in-ammoniak`, `atommasse-ablesen`, `hauptgruppe-ablesen`,
`aussen-aus-gruppe`, `metall-ordnungszahl`, `sprung-lesen`, `isotop-neutronen`, `isotop-elektronen`,
`aussenelektronen-ordnen`, `gruppe-aus-schalen`, `naechstes-in-gruppe`. Mit `steps` (zum Beispiel
`sauerstoff-im-gemisch`) steht der Weg da. Vorschlag: überall ein bis zwei Schritte.

**8. `hauptgruppen` steht vor seinem Stoff.** `src/periodensystem/hauptgruppen.yaml`, `warum`. Elektron, Hülle,
Schale, Außenelektron und „2, 8, 1“ in fünf Sätzen, zwei Kapitel vor `atombau` und `schalenmodell`. Kein Befund, keine
Vorhersage; der Satz „Elemente in derselben Spalte verhalten sich ähnlich“ wird behauptet. Die Karte nennt
`schalenmodell` als Voraussetzung, das Issue stellt den Baustein in Kapitel 5; `ahead` deckt das formal. In
`erklaert/periodensystem-und-atombau` kommt dieselbe Regel (Gruppe − 10, Helium) noch einmal. Vorschlag: hier nur
Namen und Familien der Gruppen mit einem Befund lehren (drei Alkalimetalle im Steckbrief), die Außenelektronen
nach `erklaert` verlegen. Seitenadresse und IDs bleiben dabei.

**9. `atombau` übt das nächste Lernziel statt des eigenen.** `src/teilchen/atombau.yaml`. Ort und Ladung der
Bausteine (Tabelle) fragt keine Übung; `atom-bauen` und `neutronen-berechnen` gehören zu
`ordnungszahl-und-massenzahl`. `neutronen-berechnen` und `schalen/…#isotop-neutronen` sind fast gleich. Dazu:
nur drei Übungen, fünf Textblöcke hintereinander (Hinweis des Checks), die leichteste Aufgabe steht am Ende.
Vorschlag: als erste Übung eine Zuordnung Baustein ↔ Ort ↔ Ladung; `neutronen-berechnen` vor `atom-bauen`.

**10. Lücken in den Seiten für #418** (dort beheben): Farbe, Geruch, Härte, Dichte; erstarren, kondensieren,
sublimieren; Grenzen des Teilchenmodells; Übergänge mit Teilchen üben. Kein Versuch, kein Bild auf `stoffeigenschaften`
und `reinstoffe-gemische`; je nur drei Übungen auf `reinstoffe-gemische` und `teilchenmodell`.

**11. Zwei Kapitel beginnen ohne Versuch mit C-02** (Regeln 3). `periodensystem/periodensystem-lesen` beginnt mit
einer Geschichte (Glas mit „Na“), `schalen/ordnungszahl-massenzahl` mit einem Messbefund als Bild. Für `schalen`
trägt der Befund. Für `periodensystem` käme der Versuch von `metalle-nichtmetalle` in Frage, wenn die Seite nach vorn
rückt. Entscheidung für den PR.

**12. „Unbekanntes Atom“ mit bekannten Werten.** `src/schalen/energiestufen.yaml` `sprung-lesen` zieht auch Natrium
(5,1 · 47 …, steht im Warum) und Magnesium (7,6 · 15 · 80 · 109, steht im Beispiel). Der Inhaltsleitfaden verlangt
andere Zahlen als Regel und Beispiel. Vorschlag: `where` schließt beide aus.

**13. Stoffe und Wörter, die die Seite nicht einführt.** `atome-ionen-molekuele` `wann-leuchtet`: Kaliumbromid und
Magnesiumchlorid sind nirgends als Salze aus Ionen genannt; die Info „Ionen sind da“ setzt das voraus. Vorschlag:
„(ein Salz)“ ergänzen. `reaktionen` `salz-verhaeltnis`: „Nitrid-Ionen“, „Phosphid-Ionen“ unerklärt; die englische
Fassung sagt „The metal … reacts with the non-metal …“, die deutsche nicht. Vorschlag: Deutsch angleichen und das
Ion mit Formel nennen. `schalenmodell` Warum: „alkalische Lösung“; `trends` Regel: „schirmen den Kern ab“.

**14. Seitenenden mit leichter Aufgabe.** `daltons-atommodell` endet mit `neue-atome` (wahr-falsch aus der Regel),
`reaktionen` hat mit `edelgas-traege` einen Rückschritt vor der schwersten Aufgabe. Vorschlag: nach vorn stellen.

**15. Kapitel `formeln` ohne schweren Schluss.** Letzte Aufgabe `sauerstoff-im-gemisch` ist zwei Schritte Rechnen.
Vorschlag: eine Begründungsaufgabe zu 2 H₂O gegen H₄O₂ oder H₂O gegen H₂O₂ (steht im Warum und in der Regel, wird nie
gefragt).

**16. Ungenutztes auf `symbole-formeln`.** Die Karte zeigt Farben und Legende für Metall und Nichtmetall, die die Seite
nicht braucht (Regeln 4: „Nichts Ungenutztes“). Die Tabelle alter Namen (Fe, Cu, Ag) übt keine Aufgabe.

**17. Generische Rückmeldung in Auswahl- und Zuordnungsaufgaben ohne `mistakes`:** `zustand-bestimmen`,
`stoff-erkennen`, `symbol-zuordnen`, `metall-ordnungszahl`, `naechstes-in-gruppe` (nur ein Fehler erkannt). Der Tipp
hilft, steht aber hinter einem eigenen Knopf.

**18. Hinweise, die die Antwort fast nennen.** `trends` `halogen-heftig`, Info zu Fluor: „Oben reagieren sie am
heftigsten.“ Bei drei Optionen bleibt dann nur eine. Vorschlag: „Vergleiche, wie weit das neue Elektron vom Kern
entfernt ankommt.“

**19. Schreibweisen.** „Wasserstoffatome“, „Kohlenstoffatom“, „Methanmolekül“ (`symbole-formeln`) neben
„Sauerstoff-Atome“, „Wasser-Molekül“ (übrige Seiten, Regeln 2). `src/data/elementprofile.yaml:1358`
„Schmelzpunkt“ statt „Schmelztemperatur“.

**20. Hinweise aus `lernapps check`** (kein Fehler): `reinstoffe-gemische` nur 3 Übungen; Textlast auf
`periodensystem-lesen` (397 Wörter), `stoffeigenschaften`, `reinstoffe-gemische`, `atombau`; mehrere Lernziele je
Seite auf `stoffeigenschaften` (4), `teilchenmodell` (2), `symbole-formeln` (2); `daltons-atommodell` vor
`teilchenmodell`.

**21. Selbsteinschätzung.** Enthält ratbare oder triviale Aufgaben: `teilchenarten-zuordnen` (Fund 2),
`metall-eigenschaft`, `rubidium-vorhersage`. Vorschlag nach den Umbauten: `ladung-bestimmen` doppelt statt
`teilchenarten-zuordnen`.

## Was gut ist und bleiben soll

- Versuche mit Vorhersage vor jedem Schritt (`metalle-nichtmetalle`, `periodensystem-und-atombau`, `reaktionen`), die
  Erklärung steht erst im letzten Schritt.
- Aufgaben, die Beobachtung von Deutung trennen (`versuch-beobachtung`, `leitfaehigkeit-beobachtung`).
- Ablenker aus echten Fehlvorstellungen: Gas wiegt nichts, Atome schrumpfen, Teilchen wachsen, NaCl-Molekül, Ionen
  entstehen erst im Wasser.
- Rückmeldungen der Zählaufgaben in `formeln` und der Bau-Komponenten nennen den Denkfehler, nicht die Zahl.
- „Ebene / Das siehst du / Das bedienst du“ steht vor jeder Komponente.

## Nicht geprüft

- Fachliche Richtigkeit der Werte (Atommassen, Ionisierungsenergien, Schmelztemperaturen), Sicherheit, Bildrechte:
  Sache der fachlichen Prüfung.
- Bilder und Komponenten nicht als Bild angesehen, nur als Text, über Bedienung und Rückmeldung. Layout bei 360 px und
  1280 px, Farben, Kontraste: nicht beurteilt.
- Englisch: zwei Seiten ganz im Browser gelesen (`reaktionen`, `energiestufen`), alle 1579 Textpaare maschinell auf
  gleiche Zahlen, deutsche Reste und Längen verglichen. Nicht jede englische Seite Satz für Satz gelesen, englische
  Übungen nicht bearbeitet.
- Selbsteinschätzung (`/einschaetzung/`) und Tutor-Seiten nicht durchgespielt, nur die Auswahl der Aufgaben gelesen.
- Die 277 Steckbriefe in `PeriodicTable` und die Fassungen ohne JavaScript (`nojs`) nicht gelesen.
- Generierte Aufgaben: je ein bis drei gezogene Fälle, nicht alle Datensätze. Die Tests der naiven Löser
  (`*Aufgaben.test.ts`) nicht ausgeführt.
- Ziehen mit der Maus in Ordnungsaufgaben und Tastaturbedienung nicht geprüft (nur die Pfeilknöpfe).
- Die Lernlandkarte selbst nicht bewertet; ihre „Ich kann“-Sätze sind als Maßstab übernommen.
