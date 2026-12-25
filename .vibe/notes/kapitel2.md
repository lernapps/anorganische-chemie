# Kapitel 2 `periodensystem`: Notizen für den Koordinator (2026-12-23)

Gebaut: `metalle-nichtmetalle` (Slice 2) mit Versuch (C-02). `periodensystem-lesen` unverändert, `hauptgruppen` nicht angefasst.

## Für app-content / Plan

- Neuer Abschnitt `versuch` (nach `warum`), neue Übungen `versuch-beobachtung`, `metall-ordnungszahl`; bleibende IDs
  `art-finden`, `metalle-fest`, `metall-eigenschaft`, `bor-halbmetall` mit neuem Text (vorher ohne Seite lösbar).
- Naiver Löser: `src/components/MetalleAufgaben.ts` mit Test.
- C-02 kopiert; **Abweichung** von der Vorlage: `feststoff: gelb` (Schwefel) in `VersuchAnzeige.ts`/`.vue`.
- Vor dem Versuch kein `single-choice` zur Gerätewahl (wäre ohne Seite lösbar); stattdessen Schätzfrage im Text.

## Quellen (geöffnet)

- de.wikipedia.org: Metalle, Nichtmetalle, Halbmetalle, Kupfer, Eisen, Aluminium, Quecksilber, Silicium.
- en.wikipedia.org: Sulfur (elektrischer Isolator), Graphite (leitet).
- Schwefel H315/GHS07: Sicherheitsdatenblatt Merck Art. 107983 (Stand 2010), Kopie unter
  https://www.bl.physik.uni-muenchen.de/tandem/asi/sdb/schwefel.pdf

## Unbelegt / für den PR

- „Schwefel schlecht formbar, ohne Metallglanz“: nur aus der allgemeinen Aussage im Artikel Nichtmetalle.
- Schutzbrille und „fest, kein Gefahrenzeichen“ für Kupfer- und Eisenstück: nicht mit Datenblatt belegt.
- Kiste mit drei Stoffen: erfundene Rahmengeschichte.
- Sicherheitsdatenblatt ist alt und stammt nicht von der Herstellerseite.

## Funde

- Ausdruckssprache: Wahrheitswerte lassen sich nicht rechnen; `sortBy([a, b, c, d], art)` ersetzt das.
- e2e 360 px mit `vp preview` hier: „404“ auf allen Seiten mit Komponenten (auch unveränderten); in eigenem Lauf ist es
  `/favicon.ico`. 382 Wörter Text auf der Seite (Hinweis ab 350).
