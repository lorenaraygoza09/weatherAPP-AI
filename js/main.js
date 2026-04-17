import { getWeatherData } from './services/weatherService.js';
import { renderWeather } from './ui/render.js';

const form = document.getElementById("weatherForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const city = document.getElementById("cityInput").value;

  try {
    const data = await getWeatherData(city);
    renderWeather(data);
  } catch (error) {
    console.error(error);
    document.getElementById("result").textContent =
      "Error al obtener el clima";
  }
});
