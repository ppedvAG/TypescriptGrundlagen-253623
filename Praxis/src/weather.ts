export type WeatherResponse = {
  current_weather: {
    temperature: number;
    windspeed: number;
    weathercode: number;
  };
};

export async function getWeatherByCity(city: string): Promise<WeatherResponse | null> {
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
  );
  const geo = await geoRes.json();
  if (!geo.results || geo.results.length === 0) {
    return null;
  }

  const { latitude, longitude } = geo.results[0];
  return getWeatherByCoordinates(latitude, longitude);
}

export async function getWeatherByCoordinates(latitude: number, longitude: number): Promise<WeatherResponse> {
  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
  );

  return await weatherRes.json() as WeatherResponse;
}
