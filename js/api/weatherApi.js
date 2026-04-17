export async function fetchWeather(city) {
  const url = `https://api.open-meteo.com/...`; 
  const response = await fetch(url);
  const data = await response.json();
  return data;
}