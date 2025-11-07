Erzeuge eine einzelne Markdown-Datei (.md) mit folgendem Inhalt:

1) Eine exportierte TypeScript-Klasse `Person`:
   - Felder: `name: string`, `age: number`, `friends: Person[]`

2) Eine Funktion `generatePeople(): Person[]`, die:
   - ein Array aus 10 Personen erzeugt
   - echte Vornamen verwendet (keine "Person1")
   - zufällige Alterswerte setzt
   - bei den meisten Personen 1–3 zufällige Freunde im selben Array einträgt

3) Eine Markdown-Tabelle, die typische LINQ-Methoden ihren JavaScript/TypeScript-Array-Methoden gegenüberstellt:
   Where → filter, Select → map, OrderBy → sort, Any → some, All → every, FirstOrDefault → find ?? default, Average → reduce/length, Count → length, plus SelectMany → flatMap, Distinct und Except mit Entsprechungen aus JS/TS.

4) Eine Funktion `main()`:
   - ruft `generatePeople()` auf
   - besitzt auskommentierte Code-Blöcke mit den JS/TS-Entsprechungen der LINQ-Methoden, sodass man diese nacheinander aktivieren kann
   - fügt zusätzlich ein Beispiel für SelectMany (friends flachziehen) hinzu

5) Schreibe alles klar strukturiert in Markdown:
   - Überschriften
   - Codeblöcke mit ```ts
   - Tabelle in Markdown-Tabellenformat
   - Keine äußeren Erklärungen, nur klarer, kopierbarer Inhalt.
