# Nachprüfung der Lernprüfung: Atome und Periodensystem (#420)

Stand: `origin/work` bei `52238918`, geprüft am 2026-12-23 von einem Agenten (Fable 5.2), der an der App nicht mitgebaut hat.
Umfang: nur die behobenen Stellen zu den Funden 1–6 („muss vor dem Merge“) aus `.vibe/lernpruefung.md`.
Vorgehen: eigener Worktree, `npm ci`, `vp dev`, Chromium über Playwright (360 px, ohne Trace). Jede geänderte Übung auf
Deutsch und Englisch mindestens einmal falsch und einmal richtig beantwortet, danach der Diff von `52238918` gelesen.
Am Code nichts geändert, nichts gepusht, keine fremden Zugangsdaten. `ElementFinder.test.ts`: 49 von 49 Tests grün.
Nicht geprüft: `lernapps check`, e2e, Selbsteinschätzung, alle nicht geänderten Seiten, die Funde 7–21.

## Ergebnis

| Fund | behoben | Beleg im Browser |
|---|---|---|
| 1 Rückmeldung nennt die Lösung (`hauptgruppe-finden`) | **ja** | H, B, Al markiert bei „Chalkogene“ → „Nicht dazu gehören: 3. Noch fehlen: 5. Lies in der Regel nach, in welcher Spalte die Gruppe steht.“ Keine Namen mehr. EN gleich. Namen erst nach „Lösung“. |
| 2 Triviale Aufgaben | **ja** (sechs Stellen, siehe unten) | |
| 3 Falscher Tipp (`bor-halbmetall`) | **ja** | Tipp nennt jetzt Silicium, DE und EN. |
| 4 Hauptgruppen nennen | **ja** | Regel nennt alle acht Familien mit Nummer; `gruppenname-zuordnen` und `hauptgruppe-finden` fragen nach dem Namen; Glossar: Alkalimetall, Halogen, Edelgas. |
| 5 Vorhersage auf `trends` | **ja** | Bei allen drei Eigenschaften steht nach dem Wechsel wieder nur „Auflösen“ / „Show the answer“; auch beim Zurückwechseln. |
| 6 Typische Fehler nicht erkannt | **ja** | siehe unten |

Neue Funde „muss vor dem Merge“: **keine**.

## Zu Fund 1 und 2: `hauptgruppe-finden`

- Aufgabe: „Tippe auf alle Elemente dieser Gruppe: {Name}.“ Die Kopfzeile der Karte ist leer (keine römischen Zahlen), die
  Felder sind einfarbig. Fünf Familien: Alkalimetalle, Erdalkalimetalle, Chalkogene, Halogene, Edelgase (Seeds 1–5).
- Richtige Lösung für alle fünf Seeds auf DE und EN gelöst: „Richtig!“. Alkalimetalle zählen ohne Wasserstoff
  (Li, Na, K, Rb, Cs, Fr); Chalkogene mit Polonium, Halogene mit Astat, Edelgase mit Helium. Fachlich richtig.
- Nicht mehr trivial: Man muss den Namen aus der Regel einer Spalte zuordnen und die Spalte ohne Kopfzeile finden.
  Stufe leicht bis mittel.

## Zu Fund 2: die übrigen Aufgaben

| Übung | neu | Stufe | fachlich |
|---|---|---|---|
| `kupfer-kabel` | Draht im Ofen bei 900 °C: Kupfer oder Aluminium, mit Begründung | leicht | richtig (Cu 1085 °C, Al 660 °C / 2470 °C stehen in der Tabelle der Seite) |
| `platz-finden` | entfernt, ID nicht wiederverwendet | – | – |
| `gruppenname-zuordnen` (neu) | Kalium, Calcium, Brom, Argon ↔ Familie | leicht | richtig |
| `hauptgruppe-brom` | „genauso viele Außenelektronen wie Brom, was folgt für den Platz?“ | leicht bis mittel | richtig; Ablenker Zeile/Nachbarfeld sind die typische Verwechslung |
| `zustand-beschreibung` | drei Beobachtungen (Eiswürfel, Tinte, Spritze) ↔ Erklärung mit Teilchen | mittel | richtig |
| `teilchenarten-zuordnen` | Teilchen über Kerne, Protonen, Elektronen beschrieben | mittel | richtig (18/18, 19/18, 9/10; CO₂: 6 + 8 + 8 = 22) |
| `baustein-zuordnen` (neu, `atombau`) | Was wurde entfernt: Elektron, Neutron, Proton? | mittel | richtig |

Alle falsch und richtig beantwortet, DE und EN: Rückmeldung nennt Tipp und Zahl der richtigen Paare, nie die Lösung.
`neutronen-berechnen` steht jetzt vor `atom-bauen`; die Seite endet nicht mehr mit der leichteren Aufgabe.

## Zu Fund 6

| Übung | Eingabe | Rückmeldung |
|---|---|---|
| `salz-verhaeltnis` (Mg + N, richtig 4) | 6 | „Du hast je ein Ion zu einem Ion genommen …“ |
| | 2 | „Das ist die Ladung eines Metall-Ions …“ |
| | 9 | „Du hast die Ladungen vertauscht …“ |
| | Lösung | drei Schritte: Ladungen, 6 · 2, teilen |
| `ionenladung` (Schwefel) | 6 | „Das ist nicht die Zahl der Elektronen, die wechseln …“ |
| `ionenladung` (Aluminium) | 5 | dieselbe Meldung; −3 → „Das Vorzeichen stimmt nicht“ (auch mit U+2212) |
| `groesse-ordnen` (Li, Be, C) | umgekehrt | „Mehr Elektronen heißt hier nicht größer …“; Lösung mit zwei Schritten |
| `aussenelektronen-zaehlen` | Kalium 9, Calcium 10 | „Du hast die dritte Schale weiter gefüllt …“; Lösung zeigt 2, 8, 8, 1 |

EN jeweils gleich. Keine Meldung nennt das Ergebnis.

## Kann später (neu gesehen, kein Hindernis)

1. `kupfer-kabel` (`src/stoffe/stoffeigenschaften.yaml`): Nur die richtige Option nennt die Schmelztemperatur, beide
   falschen heißen „Aluminium“. Wer die Regel kennt, braucht die Tabelle nicht. Vorschlag: ein Ablenker „Aluminium, weil
   seine Schmelztemperatur über 900 °C liegt“, dann entscheidet erst der Wert 660 °C.
2. `baustein-zuordnen` (`src/teilchen/atombau.yaml`): „Das Element bleibt ungeladen, das Atom ist nur leichter.“ mischt
   Stoff- und Teilchenebene (Regeln 3). Vorschlag: „Das Atom bleibt ungeladen und dasselbe Element, es ist nur leichter.“
3. `aussenelektronen-zaehlen`: Bei allen Elementen außer K und Ca ist `weiter: -1`. Die Eingabe „-1“ bei Chlor meldet
   „Du hast die dritte Schale weiter gefüllt“. Kein Kind tippt das, aber die Meldung ist dort falsch.
4. `hauptgruppe-finden`, Alkalimetalle mit Wasserstoff markiert: „Nicht dazu gehören: 1. Noch fehlen: 0. Lies in der Regel
   nach, in welcher Spalte die Gruppe steht.“ Die Spalte stimmt aber; der Hinweis führt nicht zu Wasserstoff. Die Regel
   sagt „ohne Wasserstoff“, das reicht knapp.
5. `ionenladung` und `salz-verhaeltnis`: Jede Eingabe außerhalb der drei erkannten Fehler bekommt weiter „Lies dazu noch
   einmal auf dieser Seite nach.“ (Vorlage, steht schon in `pr.md`).
6. `edelgas-traege` (nur verschoben): Die Rückmeldung zum Ablenker „gar keine Elektronen“ lautet „Argon hat 8
   Außenelektronen“ und verrät damit fast die richtige Option.
7. `salz-verhaeltnis` (nicht geändert, beim Lösen gesehen): Paare wie Natrium + Stickstoff. Natrium reagiert mit
   Stickstoff praktisch nicht zu einem Salz; als Rechenaufgabe nach der Edelgasregel richtig, als Aussage über den
   Stoff fraglich. Gehört zur Fachprüfung.
