# Hinweise für Agenten

Öffentliche Website holzwerkstatt.github.io (GitHub Pages, Branch `main`). Nichts aus privaten Repos übernehmen.

- **Gestaltung** nur mit den Bausteinen aus `assets/` (übernommen aus dem Repo `design` mit `just uebergeben`,
  Prüfsummen in `DESIGN.sha256`), kein eigenes CSS. Regeln: design `plattformen/corporate.md` § 6.1.
- **Texte schreibt der Mensch.** Vorhandene Texte wörtlich übernehmen, keine Slogans, Unterzeilen, Übersetzungen
  oder Linktexte erfinden – fehlt ein Text, fragen.
- **Eine Adresse je Seite** für alle Sprachen (die Adressen stehen in App Store Connect); sichtbar ist eine Sprache
  (`sprachwahl.js`, Standard Englisch, `?lang=de`). Anker: Deutsch ohne Präfix (`#intervals`), Englisch mit `en-`.
- **Nur veröffentlichte Apps** bekommen eine Unterseite (`<app>/`) und einen Abschnitt in `privacy.html`.
- Veröffentlicht wird nur nach Freigabe durch den Nutzer.

## Prüfen statt raten

- Aussagen wie „geht“ oder „online“ nur mit Beleg: lokal und nach dem Merge auf der echten Adresse prüfen
  (Links und Anker, Farbprüfung `pruefen-farben.mjs` aus design, Sprachwahl, Bilder hell/dunkel/schmal).
  Was nicht geprüft ist, ausdrücklich „nicht geprüft“ nennen.
- Vor jedem Merge `/code-review` anbieten.
- PRs füllen „Geprüft“ und „Nicht geprüft“ aus (`.github/pull_request_template.md`). `main` ist geschützt: Mergen nur mit grünen Prüfungen.

## Kontext sparen

Alles, was ein Agent liest oder ausgibt, wird bei jedem weiteren Schritt des Chats erneut bezahlt.

- **Große Dateien nie ganz lesen.** Erst suchen (`grep -n '<Kennung>' <datei>`, Überschriften: `grep -n '^#' <datei>`),
  dann nur den Treffer mit Umgebung lesen. Dokumente über 12 KB blockt der Token-Wächter.
- **Suchen mit `rg` oder `git grep`** (beachten `.gitignore`) – nicht `grep -r` oder `find` über das ganze Repo.
- **Ausgaben begrenzen:** nur Fehlschläge, sonst `| tail -40`; Logs und Diffs nie vollständig ausgeben.
- **Ein Chat = ein Repo und eine Aufgabe.** Danach Übergabe und neuer Chat; das andere Repo bekommt einen eigenen Chat.
- **Nicht warten und nicht pollen.** Wartezeiten übernimmt ein Skript in einem einzigen Aufruf.
- **Erkundung an Subagenten:** Sie melden Pfade und Zeilennummern, keine Dateiinhalte.
- **Sagt der Mensch „Limit“ oder „Übergabe“: sofort stoppen.** Die Aufgabe nicht mehr abschließen, nur die Übergabe
  schreiben (erledigt, offen, eigene Branches/Worktrees, wartet auf den Menschen – höchstens 40 Zeilen) und enden.
