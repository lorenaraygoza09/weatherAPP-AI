import { getCityImage } from '../utils/helpers.js';
export function renderWeather(data) {
  const resultDiv = document.getElementById("result");

  const imageUrl = getCityImage(data.name);

  const forecastHTML = data.forecast
    .map(day => `
      <div class="day">
        <h4>${day.date}</h4>
        <p>🌡️ ${day.minTemp}°C - ${day.maxTemp}°C</p>
        <p>${day.description}</p>
      </div>
    `)
    .join("");

  resultDiv.innerHTML = `
    <h2>${data.name}, ${data.country}</h2>

    <img class="city-image" src="${imageUrl}" alt="${data.name}" />

    <h3>Pronóstico de 5 días</h3>
    ${forecastHTML}
  `;
  console.log(getCityImage(data.name));
}