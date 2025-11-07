Erzeuge mir ein minimal verständliches TypeScript-Beispielprojekt mit folgendem Inhalt:

- Eine HTML-Datei mit einem Input-Feld für eine Stadt und einem Button.
- Beim Klick wird eine Funktion in TypeScript aufgerufen.
- In TypeScript gibt es:
  - ein Module `weather.ts`, das ein `WeatherResponse`-Typalias exportiert und eine async-Funktion `getWeather(city: string)` bereitstellt, die Wetterdaten von Open-Meteo lädt (Stadt → Geocoding → aktuelles Wetter).
  - ein Module `main.ts`, das `getWeather` importiert, den Button klickbar macht und das Ergebnis in ein div schreibt.
- Es soll eine `tsconfig.json` erzeugt werden (ES2020, "module": "ESNext", outDir: "dist", sourceMap: true).
- Die HTML-Datei soll `dist/main.js` via `type="module"` laden.
- Füge außerdem eine VS Code `launch.json` hinzu, um das Projekt im Browser debuggen zu können.
- Keine unnötigen Libraries, kein Framework, nur Browser + fetch + DOM.
- Erkläre nicht, einfach nur Code liefern.
