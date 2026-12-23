# Kapitel 3 `teilchen` (Slices 6, 7) – Notizen für den Koordinator

## Wünsche an gemeinsame Dateien

- app-content, „Competencies“: neue Seite `src/teilchen/atome-ionen-molekuele.yaml` (`teilchenarten-zuordnen`,
  `ladung-bestimmen`, `kochsalz-teilchen`, `trockenes-salz`); `atombau` zusätzlich `leitfaehigkeit-beobachtung`.
  `atombau` nennt nur noch `atombau-bausteine`; `ordnungszahl-und-massenzahl` braucht die Seite aus Kapitel 4.
- app-content: „Molekül“/„Ion“ sind nicht mehr zu vermeiden; „Ion“ steht als `definition` auf der neuen Seite,
  „Molekül“ weiter auf `formeln/symbole-formeln` (hier nur im Text erklärt).
- `Ordnungszahl` und `Massenzahl` bleiben als `definition` auf `atombau`: Kapitel 4 definiert sie nicht noch einmal.
- Schalen sind von `atombau` entfernt (kommen in Kapitel 4); `atombau` hat keine Vorschau darauf außer dem Satz beim Baukasten.

## Abweichungen

- Neue Seite in `teilchen/chapter.yaml` eingetragen und dessen `summary` ergänzt (ohne Eintrag baut die App nicht).
- `AtomLupe`: die Wörter für Schalen und Energiestufen sind jetzt optional (eine Seite gibt nur, was sie zeigt).
- Teilchenkasten aus #420: C-01 mit Zuordnung statt eigenem Sortierbauteil (wie im Plan).
- `neutronen-berechnen` zieht nur noch Elemente mit ungleicher Protonen- und Neutronenzahl (naiver Löser).
- `atom-bauen` (AtomBuilder, unverändert) zeigt Elektronen auf Ringen, obwohl Schalen erst in Kapitel 4 kommen, und
  nennt nur die Elemente 1–10.

## Quellen (2026-12-23 geöffnet)

de.wikipedia.org: Atom, Atomkern, Elektron, Proton, Neutron, Massenzahl, Ordnungszahl, Ion, Molekül, Elektrolyt,
Elektrische Leitfähigkeit, Natriumchlorid, Salze; en.wikipedia.org: Ion, Molecule.

## Unbelegt / ungeprüft

- „Helium ist ein Gas aus einzelnen Atomen“: Artikel Edelgase nicht geöffnet (HTTP 429), aus Fachwissen.
- „Dalton, um 1800, volle Kugeln ohne Ladung“: nicht an einer Quelle geprüft (Kapitel 1 belegt Dalton).
- Versuch: Sicherheit nur „Schutzbrille“; kein Sicherheitsdatenblatt zu Natriumchlorid geöffnet, die Seite nennt
  keine Gefahr und keine Mengen.
- Atomlupe und Teilchenbilder sind Modelle ohne Maßstab (steht auf den Seiten).

## Funde

- Die Linter-Regel `prerequisites-in-order` meldet Hinweise, bis `daltonsches-atommodell` und
  `formeln-von-verbindungen` (Kapitel 1) da sind und `app.yaml` die Kapitel umordnet.
- C-02 `VersuchAnzeige` steht seit e2b61def (Kapitel 2) in `src/components/` (dort um Feststoff `gelb` erweitert); Kapitel 3
  nutzt diese Fassung unverändert.
