import { getWeatherByCity, getWeatherByCoordinates } from "./weather.js";

const btn = document.getElementById("btn") as HTMLButtonElement;
const coordBtn = document.getElementById("coordBtn") as HTMLButtonElement;
const cityInput = document.getElementById("city") as HTMLInputElement;
const coordInput = document.getElementById("coordinates") as HTMLInputElement;
const result = document.getElementById("result") as HTMLDivElement;

// Karte initialisieren
const map = L.map('map').setView({ lat: 52.52, lng: 13.405 }, 6); // Berlin als Startpunkt
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 18
}).addTo(map);

let selectedLat: number | null = null;
let selectedLng: number | null = null;

// Klick-Handler für die Karte
map.on('click', (e: { latlng: { lat: number; lng: number } }) => {
    selectedLat = e.latlng.lat;
    selectedLng = e.latlng.lng;
    coordInput.value = `${selectedLat.toFixed(4)}, ${selectedLng.toFixed(4)}`;
});

// Handler für Stadt-Suche
btn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) return;

    result.textContent = "Lade...";

    const data = await getWeatherByCity(city);
    if (!data) {
        result.textContent = "Stadt nicht gefunden.";
        return;
    }

    const w = data.current_weather;
    result.innerHTML = `
        <strong>${city}</strong><br>
        Temperatur: ${w.temperature}°C<br>
        Wind: ${w.windspeed} km/h
    `;
});

// Handler für Koordinaten-Suche
coordBtn.addEventListener("click", async () => {
    if (selectedLat === null || selectedLng === null) {
        result.textContent = "Bitte wählen Sie einen Punkt auf der Karte.";
        return;
    }

    result.textContent = "Lade...";

    const data = await getWeatherByCoordinates(selectedLat, selectedLng);
    const w = data.current_weather;
    result.innerHTML = `
        <strong>Position: ${selectedLat.toFixed(4)}, ${selectedLng.toFixed(4)}</strong><br>
        Temperatur: ${w.temperature}°C<br>
        Wind: ${w.windspeed} km/h
    `;
});
