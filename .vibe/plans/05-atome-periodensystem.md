---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: code
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { accessible: 1, checks-pass: 12 }
---

# Increment: Atome und Periodensystem (Issue lernapps/apps#420)

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Lernende erklären, dass Stoffe aus Atomen bestehen, schreiben sie mit Symbolen und Formeln, beschreiben den Atombau
und erklären damit das Periodensystem (Explainer nach #420, DE und EN).

## Key decisions

- Genehmigung: Recherche, Plan und Inhaltsmethode genehmigt der Orchestrator (epic/regeln.md, Nachtrag 1); beide
  Haltepunkte bleiben bis zu dessen Antwort offen. Merge und Veröffentlichen sind davon nicht erfasst.
- Auftrag C-03 bauen läuft schon vorher (Vorgabe: Komponente vor den Seiten, epic/regeln.md §1).
- Branch `work`, am Ende ein PR `work` → `main`; nie auf `main` pushen (ersetzt `increment/<NN>`, §6).
- Auflagen der Genehmigung (Orchestrator, 2026-12-23): kein Veröffentlichen, Merge, Push auf `main`, Listing oder
  Katalog-PR; die Aufgaben in Commit dazu werden mit `plan skip` und diesem Grund abgehakt. Ende ist der PR
  `work` → `main`. Musterseite prüft ein frischer Agent als Lernender; vor dem PR zwei neue Agenten: Kind der
  Zielstufe (de und en) und Chemie/Sicherheit/Bildrechte.
- Neuer Titel: „Atome und Periodensystem“ / “Atoms and the periodic table”. Neue Beschreibung (`intro`):
  „Woraus bestehen Stoffe? Aus Atomen. Du schreibst sie mit Symbolen und Formeln, schaust in ihr Inneres und findest
  heraus, warum das Periodensystem so aufgebaut ist. Auf jeder Seite übst du selbst.“ / “What are substances made of?
  Atoms. You write them with symbols and formulas, look inside them and find out why the periodic table is built the
  way it is. You practise on every page.” Ohne Klassenstufe.
- Einstiege (Nachtrag 4): kein Kehrvers, jede Seite beginnt anders; die Einleitung der App sagt auch, was man tut
  (Vorgabe des Koordinators, ersetzt den Wortlaut der Einleitung oben).
- Die Kapitel `stoffe` und `teilchen/teilchenmodell` bleiben in diesem PR stehen (entfernt erst, wenn #418 online ist).
- Didaktik aus #420: Formel-Baukasten = eigene Übungskomponente `FormelBaukasten` (Slice 5), Elektronen-Baukasten =
  `SchalenBaukasten` (Slice 9, Schalen der Elemente 1–20). Teilchenkasten: **Abweichung**, kein eigenes Sortierbauteil:
  Bilder (C-01, `figure`) mit `matching`/`generated` leisten dasselbe, zugänglich und ohne neuen Code (Slice 7).
  Trendpfeile = optionale Erweiterung von C-03 (Prop `pfeile`, Slice 13), dem Orchestrator melden. Versuche mit
  Alkalimetallen und Halogenen (Slice 11/14): nur zeigen und vorhersagen, keine Mengen, keine Anleitung, Gefahren
  aus Sicherheitsdatenblättern, ECHA oder RiSU; kann C-02 das Bild nicht, eine eigene SVG-Bildfolge.
- `periodensystem/hauptgruppen` (Kap. 2) setzt das Schalenmodell voraus: Seite und ID bleiben, `competencies:
  [hauptgruppen]` mit `ahead: [schalenmodell]` und eine kurze Wiederholung „Außenelektronen“ auf der Seite (Slice 11).
- Nachtrag 2: `gestis-api.dguv.de` und jedes nicht an uns gegebene Token, Passwort oder Schlüssel sind tabu (auch für
  Subagenten, im Auftrag nennen); 401/403 heißt andere Quelle. Unbelegte Gefahren streichen oder im PR nennen.
- Quellen werden geöffnet, bevor geschrieben wird; Unbelegtes steht im PR.
- Der Versuch von Kapitel 2 steht auf `metalle-nichtmetalle` (Leitfähigkeit), nicht auf der Musterseite: Zum Ablesen
  der Karte gibt es nichts zu beobachten (guess; abweichend von „jedes Kapitel beginnt mit einem Versuch“).
- IDs und Adressen bleibender Seiten und Übungen ändern sich nicht: Keine Seite wechselt den Kapitelordner.
- `stoffe/reinstoffe-gemische`, `stoffe/stoffeigenschaften`, `teilchen/teilchenmodell` gehen an #418 und bleiben
  vorerst stehen, bis der neue Explainer online ist.
- C-01 (`kugel`) und C-02 liegen seit 2026-12-23 als Kopiervorlage in `konzepte/komponenten/`: kopieren, nicht
  nachbauen. C-01 `atom`/`ion` ergänzt dieses Repo.
- C-03 `PeriodensystemAnzeige` baut dieses Repo. `PeriodicTable` bleibt, wo es noch gebraucht wird.
- `src/data/elemente.yaml` wird die gemeinsame Datei (C-03); die alten Profile heißen `elementprofile.yaml`.
- C-03 nennt im Satz Atommasse und Elektronegativität nur, wenn die Sicht angeboten wird (guess).
- `periodensystem/hauptgruppen` behält Adresse und Kapitelordner; die Begründung über Außenelektronen kommt in neuen
  Seiten von Kapitel 5 (guess).

## Notes

### Recherche

Lernlandkarte Chemie (`https://lernapps.net/apps/map/chemie.json`, gelesen 2026-12-23), Strang
`chemie/stoffe-und-teilchen`; die 14 Ids und „Ich kann …“-Sätze gelten wörtlich von dort.

| Kap. (Stufe) | Baustein (Voraussetzungen laut Karte) | Seite (`*` = vorhanden) | Didaktik, Hürde |
|---|---|---|---|
| 1 `formeln` (7-8) | daltonsches-atommodell (teilchenmodell, elemente-und-verbindungen, massenerhaltung) | neu | Waage zuerst; Kugeln werden umgruppiert, nichts verschwindet |
| 1 | symbole-der-elemente | symbole-formeln* | Symbol: erster Buchstabe groß, zweiter klein |
| 1 | formeln-von-verbindungen | neu | Index zählt Atome; 2 H₂O ≠ H₄O₂ |
| 2 `periodensystem` (7-8) | periodensystem-lesen | periodensystem-lesen* | Karte zum Nachschlagen |
| 2 | metalle-und-nichtmetalle | metalle-nichtmetalle* | Eigenschaft gilt für den Stoff, nicht für das Atom |
| 3 `teilchen` (7-8) | atombau-bausteine | atombau* | Befund zuerst: Salzlösung leitet Strom |
| 3 | atome-ionen-und-molekuele-unterscheiden | neu | Teilchenarten unterscheiden, noch keine Bindung (#422) |
| 4 `schalen` (9-10) | ordnungszahl-und-massenzahl | neu | Isotope: gleiche Protonenzahl, andere Masse |
| 4 | schalenmodell | neu | Schalen füllen der Reihe nach (Elemente 1–20) |
| 4 | atommodell-mit-energiestufen | neu | Befund: Ionisierungsenergien springen |
| 5 `erklaert` (9-10) | hauptgruppen | hauptgruppen* (Kap. 2) und neu | He: 2 Außenelektronen trotz VIII |
| 5 | periodensystem-und-atombau | neu | Spalte = Außenelektronen, Zeile = Schalen |
| 5 | eigenschaften-im-periodensystem | neu | Trends vorhersagen, dann prüfen |
| 5 | reaktionen-mit-atommodell-vorhersagen | neu | Edelgasregel; Bindungsbruch setzt keine Energie frei |

Außerhalb des Explainers: Voraussetzungen elemente-und-verbindungen, teilchenmodell, massenerhaltung als `recap` am
Anfang von Kapitel 1. Die vorhandene `atombau` nennt zwei Bausteine; ordnungszahl-und-massenzahl bekommt eine eigene
Seite.

Quellen (je Absatz beim Bau am Text geprüft, nichts kopiert):

- Lernlandkarte: gelesen.
- KMK-Bildungsstandards 2004 (schon in der App): Stand aus dem Inhaltsleitfaden, heute nicht neu geöffnet.
- de.wikipedia.org, erreichbar (HTTP 200), **noch nicht gelesen**: Elementsymbol, Atom, Ordnungszahl, Massenzahl,
  Isotop, Ionisierungsenergie, Hauptgruppe, Alkalimetalle, Elektrische Leitfähigkeit, Massenerhaltungssatz.
- **Nicht geprüft** (HTTP 429): Atommodell, Chemische Formel, Periodensystem, Metalle, Nichtmetalle, Ion, Molekül,
  Schalenmodell, Halogene, Edelgasregel, Elektronegativität.
- Serlo Chemie (CC BY-SA 4.0), Atommodelle: erreichbar, nicht gelesen.
- Daten: `konzepte/daten` (CIAAW, Pauling-Tabelle, Wikidata). Stoffwerte aus `stoffe.yaml` vor Nutzung an der Quelle
  prüfen (Leitfähigkeit dort unbelegt). Gefahren aus Sicherheitsdatenblättern, ECHA oder RiSU (Nachtrag 2; ersetzt GESTIS). `.vibe/research-chemie.md` aus lernapps/apps: nicht gelesen.

Umfang: drin Atome, Symbole, Formeln, Periodensystem, Atombau, Schalen, Energiestufen, Trends. Draußen Bindungen
(#422), Reaktionsgleichungen (#421), Stoffebene (#418), Orbitale, Lanthanoide/Actinoide. Sprachen DE und EN, „du“,
keine Klassenstufe in Texten, Titel oder Katalog; Schreibweisen nach epic/regeln.md §2.

### Stand

| Teil | Stand |
|---|---|
| C-03 | fertig (Tests, `lernapps check`, Browser DE/EN, 360 px, dunkel); auf `metalle-nichtmetalle` eingebunden (Sicht `art`), `masse`/`en` nur vorübergehend im Browser geprüft |
| Update | Tooling 0.27.0 und Templates 0.45.6 schon aktuell, nichts zu ändern |
| Slice 1 `periodensystem-lesen` | gebaut (Musterseite), Lerncheck durch frischen Agenten erledigt, Funde behoben |
| C-01 `kugel`, `atom`, `ion` | fertig (Commit d16f97a, anderer Agent; Schnittstelle `komponenten/teilchen-anzeige/README.md`), noch auf keiner Seite |
| Kapitel 1–5 sonst | offen |

C-03 (Kopiervorlage): `src/components/PeriodensystemAnzeige.{vue,ts,test.ts}`, Daten `src/data/elemente.yaml`.
Props: `elemente`, `sichten`, `nebengruppen?`, `auswahl?`, `texte` (Felder: siehe `defineProps`); Block braucht `nojs`.
`metalle-nichtmetalle` zeigt C-03 statt `PeriodicTable`; dessen Steckbriefe bleiben auf den zwei anderen Seiten.

### Quellen der Musterseite (2026-12-23 geöffnet)

de.wikipedia.org `Periodensystem` (Zeilen/Spalten, Reihenfolge, ähnliches Verhalten je Gruppe), `Elementsymbol`,
`Atommasse` (Einheit u); en.wikipedia.org `Periodic table`; CIAAW abridged atomic weights (erreicht; die Werte selbst
stammen aus `elemente.yaml`, nicht einzeln nachgeprüft). Serlo „Das Periodensystem“: erreichbar, nur Titelgerüst
lesbar. Unbelegt für den PR: „im Chemieraum ein Glas mit Na“ ist eine erfundene Rahmengeschichte.

### Übergabe: ein Agent je Kapitel

Eigene Worktrees auf `work`, vor dem Push `git pull --rebase origin work`. Nur der Koordinator ändert `src/app.yaml`,
`chapter.yaml`, `src/data/`, `app-content`, diesen Plan und kopiert C-01/C-02 (je einmal, mit der ersten Seite, die sie
nutzt; eine ungenutzte Datei bleibt nicht liegen).

| Kap. | Slices | Dateien (`src/…`) | Braucht | Parallel |
|---|---|---|---|---|
| 1 `formeln` | 3, 4, 5 | `formeln/{dalton…,symbole-formeln,formeln-von-verbindungen}.yaml`, `components/FormelBaukasten.*` | C-01 `atom`, C-02 Waage (#419, sonst offen) | ja |
| 2 `periodensystem` | 2 | `periodensystem/metalle-nichtmetalle.yaml` | C-02, C-03 | ja |
| 3 `teilchen` | 6, 7 | `teilchen/{atombau,…molekuele}.yaml`, `components/AtomLupe.*` | Atom-Lupe, C-01 `atom`/`ion`, C-02 | nach Atom-Lupe |
| 4 `schalen` (neu) | 8, 9, 10 | `schalen/*.yaml`, `components/SchalenBaukasten.*` | Atom-Lupe | nach Atom-Lupe |
| 5 `erklaert` (neu) | 11–14 | `periodensystem/hauptgruppen.yaml`, `erklaert/*.yaml`, C-03 `pfeile` | Atom-Lupe, C-02, C-03 | nach Kap. 4 und C-03-Arbeit |

Reihenfolge: zuerst Atom-Lupe (parallel zu Kap. 1 und Kap. 2; C-01 ist fertig), dann Kap. 3 und 4
parallel, dann Kap. 5. Am Ende Koordinator: `app.yaml` (Titel, `intro`, Kapitelreihenfolge formeln, periodensystem,
teilchen, schalen, erklaert; stoffe bleibt), `app-content`, `LICENSE`, die zwei Prüfungen, PR.

### Konventionen der Musterseite (`periodensystem/periodensystem-lesen.yaml`)

- Abschnitte `warum` (kleine Geschichte, Fachwort erklärt), `entdecken` (nur bei Komponente: „**Ebene: …**“, „**Das
  siehst du:**“, „**Das bedienst du:**“), `regel`, `beispiel` (Box), `uebung`.
- Marke als Textzeile „**Ebene: Stoff|Teilchen|Formel.**“ über dem Bild.
- Höchstens 4 Textblöcke hintereinander (`explainer-text-load`): eine Abbildung dazwischen.
- Komponente nur mit den Sichten/Optionen, die die Seite braucht; `nojs` mit Inhalt, je Sprache.
- `figure`: eigene SVG in `src/images/`, `source: { de: eigene Zeichnung, en: own drawing }`, `licence: MIT`, `alt`,
  Bildunterschrift.
- Übungen nicht ohne die Seite lösbar; `generated` mit `mistakes` (Fehler und Weg, nie das Ergebnis, keine `steps` mit
  `{{answer}}`), `practice`, `hint`, Rundung genannt. Naive Löser in `components/<Seite>Aufgaben.ts` mit Test über 67
  Seeds (`PeriodensystemAufgaben.*`; der Test wiederholt die `where`-Bedingungen der Seite).
- Fachwort ins Glossar (`definition`) nur einmal in der App. `Ordnungszahl` steht noch als `definition` auf `atombau`:
  Slice 6 lässt sie dort oder verschiebt sie hierher; hier ist sie im Text erklärt.
- Ansehen: `npx vp build && npx --no -- lernapps screenshots --desktop --out <scratchpad>`; Abschnitte sind in der
  App ggf. einzeln sichtbar (`#entdecken`).

Lehren aus dem Lerncheck der Musterseite (Kapitel-Agenten: vorher lesen):

- Aufgaben ziehen nur Elemente, die die Seite zeigt (`nebengruppen: aus` → `where` auf Gruppe 1–2 und 13–18).
- Antworten zeigt die Plattform ohne Nachkomma-Null (16 statt 16,0): bei „eine Stelle“ solche Werte per `where`
  ausschließen; `mistakes` auch für die falsche Rundung.
- Text und Hinweis sagen, wo man abliest („große Karte bei …“, mit Link), wenn die Karte weit weg ist.
- Was die Seite zeigt, erklärt sie dort: Farben, Zahlenreihen, „nicht erforscht“, Namen zu Symbolen. Wortlaut wie
  versprochen (Satz nennt Hauptgruppe und Gruppe).
- Fachwort an Bekanntes anschließen (Ordnungszahl = Protonenzahl); nichts doppelt, keine Wörter wie „im Mittel“.
- Felder auf 320 px: Zahl und Symbol untereinander, Höhe 44 px; Zeilen und Spalten beschriftet.
- Links zu Wikipedia je Sprache (`url: { de: …, en: … }`); SVG mit `width`/`height`, sonst wird es riesig.

### Funde an Vorlage, Werkzeug, Karte

- Generated-Aufgabe: bei falscher Zahl ohne passenden `mistakes`-Eintrag nur „Lies dazu noch einmal nach“, der
  `hint` steht zugeklappt; kein eigener Text für „sonst“. Die Lösung zeigt keine Nachkomma-Null.
- C-03 geändert (Kopiervorlage nachziehen): Zeilennummern, Platzhalter `{g}` (Gruppe) in `texte.hauptgruppe`.

- C-03 `auswahl`: die Runtime hält jeden `string`-Prop für einen Lerntext; nötig ist `/** @verbatim */`.
- C-03 bei 360 px mit Nebengruppen: Felder ca. 16 × 30 px (Spec sieht dafür das Auswahlfeld vor).
- C-03: Der Name `elemente.yaml` war in dieser App schon belegt.
- Eine Datei in `src/data/` ohne Seite bricht Build und Tests (`explainer-unused-data`).
- Vorinstalliertes Playwright-Chromium (1243) passt nicht zur Projektversion (1259): `executablePath` nötig.
- de.wikipedia.org antwortet hier teils mit HTTP 429.

### Stand beim PR (lernapps/anorganische-chemie#118)

Offen: Haltepunkt Musterseite (keine Antwort festgehalten; er wird nicht ohne Antwort abgehakt, darum bleiben auch die
Aufgaben danach offen, obwohl Leitfaden, `lernapps check` und Ansicht laufend mitgepflegt wurden), Veröffentlichen und
Listing.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      (Hier: Block- und Komponentenreferenz von `lernapps-explainer`, nicht das README.)
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-<archetype>-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Genehmigt am 2026-12-23 vom Orchestrator (session_016NmpwdL7mBYogdz19MLRMM) im Auftrag des Menschen, mit den Auflagen unter Key decisions

### Answers

- Kein Interview: #420 ist ohne Rückfrage umsetzbar. Mensch zum Start: "Ja, leg direkt mit allen los." (2026-12-23)

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-<archetype>-design` says, and say why the guide's patterns do not fit.
- [x] Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Genehmigt am 2026-12-23 vom Orchestrator (session_016NmpwdL7mBYogdz19MLRMM) im Auftrag des Menschen, mit den Auflagen unter Key decisions

### Content method

Seitenform wie im Inhaltsleitfaden (`warum`, `regel`, `beispiel`, `uebung`), neu davor je Kapitel der Versuch (C-02)
mit „Das siehst du“ und danach „So erklärst du es“. Marke Stoff/Teilchen/Formel über jedem Bild. Glossar je Fachwort.

| Seite | Übungen (Blöcke) | Bilder, Komponenten |
|---|---|---|
| Dalton | single-choice (Masse, Umgruppieren), true-false, ordering | C-02 Waage, C-01 `kugel` |
| Symbole | generated: Name↔Symbol aus `elemente`, matching | C-03 |
| Formeln | generated: Atome zählen, number, matching | C-01, figure Kugeln + Formel |
| PSE lesen | ElementFinder (vorhanden), generated molare Masse/Ablesen | C-03 (`art`, `masse`) |
| Metalle | ElementFinder, multiple-choice, table Steckbrief | C-03 (`art`) |
| Atombau | AtomBuilder (vorhanden), number | C-02 Leitfähigkeit, Atom-Lupe |
| Atome/Ionen/Moleküle | matching, single-choice | C-01 `atom`, `ion` |
| Ordnungs-/Massenzahl | generated aus `atome` | table, Atom-Lupe |
| Schalen | generated: Verteilung, ordering | Atom-Lupe |
| Energiestufen | single-choice, generated: Außenelektronen | Atom-Lupe, figure Ionisierungsenergien |
| Hauptgruppen, Atombau, Trends, Reaktionen | generated, single-choice, ordering | C-03 (`en`), C-02 Vorhersage |

- Aufgaben sind nicht ohne die Seite lösbar; Generatoren exportieren `naiv(task)` mit Test über 67 Seeds (§4);
  Rückmeldungen nennen Fehler und Weg, nie das Ergebnis; Zahlenfelder lesen Komma, „+6“, „−2“ und Einheit.
- Abbildungen: selbst gezeichnete SVG oder frei lizenziert mit Nachweis; `alt` und Bildunterschrift; 360 px, dunkel.
- Neu (eigene Komponente): Atom-Lupe, Skizze `.vibe/sketches/atom-lupe.md`. Sie zeigt nur, Elemente 1–20, keine
  Orbitale.
- Grenzen: ohne C-01/C-02 bleiben Versuch und Teilchenbild offen; keine Versuche zum Nachmachen mit Gefahr; C-03
  ohne Lanthanoide/Actinoide, Felder mit Nebengruppen auf dem Handy klein.
<!-- archetype: content-method -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch work statt increment/… (Vorgabe epic/regeln.md §6)) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-<archetype>` and the content guide.
<!-- archetype: code-start -->
- [x] C-01 kopieren (vorgaben, konzepte/komponenten/C-01) und um die Modelle `atom` und `ion` erweitern (allein, vor Kapitel 3).
- [x] Musterseite: Lerncheck durch einen frischen Agenten als Lernender (Skill lernapps-learner-check).
- [x] Vor dem PR: neuer Agent als Kind der Zielstufe (de und en).
- [x] Vor dem PR: neuer Agent prüft Chemie, Sicherheit und Bildrechte.
- [x] PR `work` → `main` mit Funden und Ungeprüftem; kein Merge, kein Veröffentlichen, kein Katalog.
<!-- tasks: slices (5 added): one per competency, as written in Plan -->
- [x] C-03 `PeriodensystemAnzeige` mit Daten und Tests (allein).
- [x] Atom-Lupe (allein, vor Kapitel 3).
- [x] Slice 1: periodensystem-lesen (Musterseite, zuerst).
- [x] Slice 2: metalle-und-nichtmetalle.
- [x] Slice 3: daltonsches-atommodell.
- [x] Slice 4: symbole-der-elemente.
- [x] Slice 5: formeln-von-verbindungen.
- [x] Slice 6: atombau-bausteine.
- [x] Slice 7: atome-ionen-und-molekuele-unterscheiden.
- [x] Slice 8: ordnungszahl-und-massenzahl.
- [x] Slice 9: schalenmodell.
- [x] Slice 10: atommodell-mit-energiestufen.
- [x] Slice 11: hauptgruppen.
- [x] Slice 12: periodensystem-und-atombau.
- [x] Slice 13: eigenschaften-im-periodensystem.
- [x] Slice 14: reaktionen-mit-atommodell-vorhersagen.

Je Kapitel ein Subagent in eigenem Worktree (nach der Musterseite parallel); `app.yaml`, `chapter.yaml`, `src/data/`,
Leitfaden und Plan ändert nur der Koordinator. Danach: Titel und Einleitung ohne Klassenstufe, `LICENSE`.
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
- [ ] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

<!-- archetype: increment-commit -->
- [ ] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [ ] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [ ] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, content guide, messages or answers, and your choice. "None" if none. -->
