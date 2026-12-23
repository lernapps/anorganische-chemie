---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer "Anorganische Chemie – Einstieg" (de, en) for Klasse 7/8 (assumption of the creator, not fixed by a Lehrplan).
Plan: `.vibe/plans/01-anorganische-chemie.md`; current work: `.vibe/plans/05-atome-periodensystem.md`.
Being rebuilt as "Atome und Periodensystem" (lernapps/apps#420, strand `chemie/stoffe-und-teilchen`): no school year in
any text, levels Stoff/Teilchen/Formel marked, observe before explaining; `stoffe/*` and `teilchen/teilchenmodell` move
to #418 and stay until that explainer is online. Extensions (Bindungen): issue #1. Die Reaktionsseiten stehen in der App
chemie-reaktionen (Strang `chemie/chemische-reaktion`, Plan `.vibe/plans/04-reaktionen-abgeben.md`).

## Curriculum

- Schulform, Land: none (creator wants no Landeslehrplan). Jahrgang: Klasse 7/8 (assumption).
- Orientation: KMK, Bildungsstandards im Fach Chemie für den Mittleren Schulabschluss (Jahrgangsstufe 10), Beschluss
  vom 16.12.2004, https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/2004/2004_12_16-Bildungsstandards-Chemie.pdf.
  Used: F 1.1–1.3, F 2.1–2.3, F 3.1, E 7. The standards end at Klasse 10; order and depth for Klasse 7/8 are
  derived by us, not quoted from a Lehrplan.
- The creator's own material: none. The app follows the competencies below.

## Competencies

1. Kapitel `stoffe` (Stoffe und ihre Eigenschaften), KMK F 1.1, F 2.1, F 2.3
   - Ich kann Reinstoffe und Gemische unterscheiden.
   - Ich kann Stoffe nach ihren Eigenschaften ordnen.
   - Ich kann aus den Eigenschaften eines Stoffs auf seine Verwendung schließen.
2. Kapitel `teilchen` (Teilchenmodell und Atombau), KMK F 1.2, F 1.3, F 2.2
   - Ich kann mit dem Teilchenmodell erklären, warum ein Stoff fest, flüssig oder gasförmig ist.
   - Ich kann den Bau eines Atoms mit einem Atommodell zeichnen.
   - Ich kann Protonen, Neutronen und Elektronen einem Atom zuordnen.
3. Kapitel `periodensystem` (Periodensystem), KMK E 7, F 2.1
   - Ich kann aus dem Periodensystem Ordnungszahl und Elementsymbol ablesen.
   - Ich kann Elemente einer Gruppe oder Periode zuordnen.
   - Ich kann Metalle und Nichtmetalle unterscheiden.
4. Kapitel `formeln` (Symbole und Formeln), KMK F 3.1
   - Ich kann Elemente und einfache Verbindungen mit Symbolen und Formeln schreiben.

Page and exercise ids (page file, exercise id):
- `stoffe`: `src/stoffe/reinstoffe-gemische.yaml` (`gemische-finden`, `salzwasser-reinstoff`);
  `src/stoffe/stoffeigenschaften.yaml` (`zustand-bestimmen`, `siedetemperatur-ordnen`, `kupfer-kabel`).
- `teilchen`: `src/teilchen/teilchenmodell.yaml` (`zustand-beschreibung`, `wasser-fliesst`, `teilchen-groesser`, component
  `ParticleModel`); `src/teilchen/atombau.yaml` (component `AtomBuilder` id `atom-bauen`, `neutronen-berechnen`).
- `periodensystem`: `periodensystem-lesen.yaml` (`element-finden`, `ordnungszahl-finden`, `periode-hauptgruppe-finden`,
  `periode-bedeutung`, `atommasse-ablesen`, `hauptgruppe-ablesen`); `hauptgruppen.yaml` (`hauptgruppe-finden`, `aussenelektronen-finden`, `platz-finden`,
  `hauptgruppe-brom`); `metalle-nichtmetalle.yaml` (`art-finden`, `metalle-fest`, `metall-eigenschaft`, `bor-halbmetall`).
- `formeln`: `symbole-formeln.yaml` (`symbol-zuordnen`, `atome-ammoniak`, `atome-methan`).

## Content structure

- Chapter folder `src/<chapter>/` with `chapter.yaml` (title, summary, pages), listed in `src/app.yaml`.
- Chapters and pages: `stoffe` (`reinstoffe-gemische`, `stoffeigenschaften`); `teilchen` (`teilchenmodell`, `atombau`);
  `periodensystem` (`periodensystem-lesen`, `hauptgruppen`, `metalle-nichtmetalle`); `formeln` (`symbole-formeln`).
- Every page has the sections in this order and with these ids: `warum`, `regel`, `beispiel` (a box `example`),
  `uebung`. Titles: Warum, Regel, Beispiel, Übung (English: Why, Rule, Example, Practice). Every page has at least one
  exercise in `uebung`.
- Exception: the three pages of the chapter `periodensystem` have a second section `entdecken` (after `warum`) with the
  component `PeriodicTable` or `PeriodensystemAnzeige` (its `nojs` text is the text version) and end with the exercise component `ElementFinder`; the
  rule text is kept to a few sentences and the definitions. Every page also needs one standard exercise (quiz type or
  `generated`): an exercise component alone does not count as the page's exercise (build message "the page has no exercise").
- A page explains one competency group in about 150–250 words in plain German plus figure and exercises.
- Ids short and stable; never reuse a removed id (`explainer-stable-ids`).

## Languages

- `languages: [de, en]`, German first (guess: the creator asked for "mehrsprachig"; the runtime supports de and en).
- Every learner text is a map `{ de, en }` (content, data files, component props); ids, numbers, formulas, symbols are
  the same. Exercise components take a `language` prop and export `about` and `describe` per language.
- English terms: Reinstoff = pure substance, Gemisch = mixture, Aggregatzustand = state of matter, Atomkern = nucleus,
  Hauptgruppe = main group.

## Terminology

- Learners are addressed with "du". Short sentences, active voice, technical terms explained at first use and as a
  `definition` block (glossary).
- Terms: Reinstoff, Gemisch, Teilchenmodell, Atom, Proton, Neutron, Elektron, Elementsymbol, Ordnungszahl, Periode,
  Gruppe, Metall, Nichtmetall, Verbindung, Formel.
- Metall/Nichtmetall/Halbmetall: `kindId` is `metall`, `nichtmetall` or `grenzfall`; the exercise only draws clear cases, borderline
  elements (B, Si, Ge, As, Se, Sb, Te, Bi, Po, At) are shown as "Grenzfall (Halbmetall)".
- Avoid "Molekül" before page `symbole-formeln`; avoid "Ion", "Bindung", "Elektronegativität" (later chapters, issue #1).
- Chemistry notation only with `\ce{…}` and `\pu{…}`; temperatures in °C, density in g/cm³.

## Exercise patterns

- Zuordnen/Benennen: `matching` (right entries must be different) or `single-choice`; every wrong option has `info`.
  Example: `src/teilchen/teilchenmodell.yaml`, `zustand-beschreibung`. Element symbols: `generated` with
  `answer.compare: { pairs: { left: name, right: symbol } }`, `src/formeln/symbole-formeln.yaml`, `symbol-zuordnen`.
- Ordnen: `ordering` for a fixed order; with data `generated` and `compare: order`
  (`siedetemperatur-ordnen`: three drawn records `a`, `b`, `c` with `where` for distinct ones; a list cannot be a
  placeholder).
- Ablesen: `generated` with `given: { e: { pick: 1, from: { data: elementprofile } } }` and `compare: number` or
  `{ choice: [...] }` (`zustand-bestimmen`). A mistake may not equal the answer for any record, so some have none; the hint
  then says where to look.
- Finden: component `ElementFinder` (exercise) on the map of the 44 elements: task types `name`, `number`, `position` (period
  and main group), `group` (tap all elements of a main group), `outer` (any element with n outer electrons), `kind` (a metal or
  non-metal of a period). One block per task type (creator's decision, so that the tutor gets one task text per exercise): its
  prop `types` names exactly one type, and `labels` holds only the texts of that type (prompt, reason, solution texts; `kind` also
  `kindMetal`, `kindNonmetal`); the page lists the blocks in `uebung`, each after a one-line text "**Nach …:** …" saying what it
  practises; the `groups` list is written once per page with a YAML anchor (`groups: &groups`, then `groups: *groups`). Blocks:
  `element-finden` (name), `ordnungszahl-finden` (number), `periode-hauptgruppe-finden` (position) on `periodensystem-lesen`;
  `hauptgruppe-finden` (group), `aussenelektronen-finden` (outer), `platz-finden` (position) on `hauptgruppen`; `art-finden`
  (kind) on `metalle-nichtmetalle`. The task number picks the element, group, number or kind (44, 8, 8 or 12 tasks). It checks
  the property, not one model solution. Cells are neutral grey, so the map never shows the answer. Borderline elements are never
  an answer. Number words avoid plural errors: the prompt says "die Zahl der Außenelektronen ist n". A new task type is one more
  entry in `ElementFinder.ts` (case in `generate`, `params`, `reason`, its prompt in `PROMPTS`), its label texts in a new block's
  `labels`, its examples, and a test.
- Auswählen: `multiple-choice` where several options are right, every option with `info` (`gemische-finden`).
- Zählen: `number` with `tolerance: 0` and the typical mistakes (`atome-ammoniak`, `atome-methan`).
- Urteilen: `true-false` with the reason in `explanation` (`metalle-fest`: mercury is a liquid metal).
- Aufbauen: component `AtomBuilder` (exercise, elements 1–10): set protons, neutrons, electrons for a given element;
  checks the property, not one model solution.
- Entdecken: component `PeriodicTable` (not an exercise), section `entdecken` of `hauptgruppen`: colour map
  of the 44 elements (page `hauptgruppen`); tap an element for a profile (shell picture, common compounds, uses, one "Wusstest du?" fact), tap a group
  or kind in the legend to highlight it, tap a period number to highlight a row (prop `labels.periodText`), arrow keys move
  between elements. Props: `mode` (`group` or `kind`), `toggle` and `kinds` (no page uses them at present). All texts are props of the block (de, en); its `nojs` text lists every element with the same
  facts.
- Karte (C-03, shared by the chemistry explainers, spec lernapps/apps branch `konzepte/chemie`): component
  `PeriodensystemAnzeige` (not an exercise; files `src/components/PeriodensystemAnzeige.{vue,ts,test.ts}`, data
  `src/data/elemente.yaml`, a copy of `konzepte/daten`, never edited by hand). Props: `elemente: { data: elemente }`,
  `sichten` (`art`, `masse`, `en`: only those the page needs), `nebengruppen` (`aus`, `zuschaltbar` (default), `an`),
  `auswahl` (symbol), `texte` (all texts by language; `komma` is "," / "."; `periode` and `hauptgruppe` hold `{n}`). The
  block needs a `nojs` text. On `metalle-nichtmetalle` and `periodensystem-lesen` it stands in place of `PeriodicTable`; `hauptgruppen` follows when rebuilt (plan 05).
- Visualisieren: component `ParticleModel` (not an exercise) with a temperature slider and a `nojs` text.
- Data files `src/data/`: `stoffe.yaml` (9 pure substances: state, melting and boiling point), `elementprofile.yaml` (all 44
  elements of the eight main groups without the superheavy ones: `number`, `shells`, `group`, `mainGroup`, `outer`
  electrons, `period`, `kind`, `kindId`, and for the profiles of `PeriodicTable` the lists `compounds` and `uses`, the
  `fact` and, where fewer exist, a `note`), `atome.yaml` (elements 1–20 with mass number and neutrons, because the most common isotope is not clear for
  heavier elements). Same fields in every record, but `note`. Every value was checked against an opened source (named in the file's
  comment); new values need the same check.

## Pattern page (rebuild)

`periodensystem/periodensystem-lesen`: conventions in plan 05 ("Konventionen der Musterseite"): short story in `warum`,
"Ebene / Das siehst du / Das bedienst du" before a component, at most 4 text blocks in a row, own SVG figures with
credit, `generated` tasks with `mistakes` that never name the result, naive solvers tested over 67 seeds
(`components/PeriodensystemAufgaben.*`). Shells are not used on this page (introduced later).

## Figures

- Colours: Protonen rot, Neutronen grau, Elektronen blau, in all figures and components. Labels in both languages.
- Main groups in `PeriodicTable`: one light fill per group (`COLORS` in `PeriodicTable.ts`), dark text; every cell also names its
  group in text (legend, roman numeral in the header row, accessible name), so colour is never the only signal. A new fill needs a
  contrast of at least 7:1 with the text colour (`PeriodicTable.test.ts` checks it). The view by kind has three fills
  (`KIND_COLORS`: metal blue, non-metal orange, borderline case green), same rule.
- Teilchenmodell: component `ParticleModel` with a temperature slider and a `nojs` text, and a `table` of the three states.
  No bundled images so far; own images would go to `src/images/` with `source: eigene Arbeit` and a licence.
- Atommodell: drawn live by the component `AtomBuilder` (nucleus, shells K–N). Periodensystem: the component `PeriodicTable`
  (main groups as columns, periods as rows, symbol and atomic number per cell), built from `elementprofile.yaml`; no static table.
- Every figure: `alt` says what it shows, caption what to look at; works at 360 px.
- Origin of drawings: own work, code of this repository (MIT); no third-party images.

## Sources

- KMK Bildungsstandards (above), read in full.
- Second explanations, opened and checked by title: Serlo Chemie (CC BY-SA 4.0), linked only, no sentences copied:
  `https://de.serlo.org/chemie/155713/was-ist-chemie`, `.../155714/grundlagenbegriffe`, `.../155706/stoffe`,
  `.../18902/stoffeigenschaften`, `.../19470/atommodelle`, `.../158240/das-periodensystem-der-elemente`,
  `.../155738/chemische-zeichensprache`. Serlo Chemie is marked "im Aufbau".
- Not used: Wikibooks "Anorganische Chemie für Schüler" (licence unclear, GFDL), Bildungsserver link list.
- Data values and facts: de.wikipedia.org articles opened on 2026-10-18 and named in the comment of each data file
  (elements, Metalle, Halbmetalle, Nichtmetalle, Hauptgruppe, Reinstoff, Aggregatzustand and the
  articles of the substances in `stoffe.yaml`). Wikipedia is CC BY-SA: facts are taken, no sentences are copied; links
  point to the articles.

## Element profiles (PeriodicTable)

- Per element in `src/data/elementprofile.yaml` (the blocks name it: `props.elements: { data: elementprofile }`, once for all pages;
  never copy it into a block): 2–3 common compounds (formula with plain digits, shown with subscripts; a short
  text), 2–3 uses, one "Wusstest du?" fact, and a `note` where fewer exist (noble gases, rare or radioactive elements).
- Written in own words from the German Wikipedia article of the element (sections Verwendung, Verbindungen, Vorkommen,
  Geschichte), de and en, at most about 110 characters per text, school year 7/8. No sentences copied.
- Each claim was checked against the article by a quoted fragment before it went in (277 claims, all found). A new or changed
  claim needs the same check against an opened source; if the source does not say it, leave it out.
- Group texts (`props.groups`) come from the Wikipedia articles of the eight groups, the same way.

## Adding a chapter or round

1. Write the competencies ("Ich kann …") for the chapter into "Competencies" above.
2. Create `src/<chapter>/chapter.yaml` and list the folder in `chapters` of `src/app.yaml`.
3. One page file per competency group with the sections `warum`, `regel`, `beispiel`, `uebung`; list the pages in
   `chapter.yaml` in reading order.
4. New facts into `src/data/*.yaml` once, with the source checked; exercises from the patterns above.
5. Add `topics` (page path, section id) to the catalog entry; add the page/exercise ids to "Competencies".
6. `npx lernapps check`, then commit.

## Rules learned from mistakes

- Texts of quiz-type exercises (`number`, `single-choice`, …) may contain `$…$` formulas with the template from
  cae5b90 on, but its end-to-end test "one <math> per formula" does not count them yet (issue lernapps/app-templates#47) and
  fails the check. Until that is fixed: write formulas in the question text with Unicode subscripts and an arrow
  (`x H₂ + O₂ → 2H₂O`), so the question stays complete inside its card. A `formula` block above the question is not used: on a phone
  it scrolls out of sight. Once #47 is fixed, use `$\ce{…}$` in the text.
- No `scoped` styles in components. Vue then builds a shared helper chunk named `_plugin-vue_export-helper-….js`, and GitHub
  Pages without a `.nojekyll` file does not serve files that start with an underscore: the helper gets a 404 and every component
  silently stays on its `nojs` text (the first published version had exactly this). Component classes carry their own prefix
  (`pt-`, `ef-`, `atom-builder`, `particle-model`) instead. After a build, `find dist -name "_*"` must print nothing; to test
  like Pages, serve `dist` with a server that answers 404 for paths with a segment starting with `_` or `.` and check that
  `.explainer-component[data-hydrated]` is set for every component.
- Names of functions and variables in components must not be browser globals (`prompt`, `alert`, `location`, …): the build
  rejects them outside `onMounted` (rule `vue-component-browser-globals`). The rule also flags a local function named `prompt`.
- A prop with a literal-union array type must be written inline in the `defineProps` (`("a" | "b")[]`); a local alias is not accepted.
- Exercise components are only the input of their task (runtime from lernapps/app-templates#86 on): they emit `answer` with
  the learner's answer each time it changes (`undefined` while there is none), have no "Prüfen" button and no `<form>` of their
  own, and the explainer checks, shows the feedback and the reason (`reason(task, answer, props, lang)`, `undefined` for a right
  answer). The component must not show its own feedback line (it appeared twice in `AtomBuilder`). Their logic also exports
  `template`, `params`, `mistakes` and `show` for the tutor's table; `mistakes` gives only fixed wrong answers (`AtomBuilder`:
  the mass number as neutrons), `undefined` for a mistake that is many answers.
- Every `generated` exercise sets `practice`, the sentence above its live task, naming what changes ("… mit immer neuen Elementen:",
  "… mit immer neuen Stoffen:"), in both languages. The worked tasks with solutions stay hidden with JavaScript (the template's
  default `workedTasks: without-javascript`); do not set `workedTasks: always`.
