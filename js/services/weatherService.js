/**
 * Obtiene información del clima actual para una ciudad usando la API de Open-Meteo.
 * La función realiza dos pasos:
 * 1. Convierte el nombre de la ciudad en coordenadas (latitud y longitud)
 *    mediante la API de geocodificación.
 * 2. Usa esas coordenadas para obtener el clima actual.
 *
 * @async
 * @function getWeatherData
 *
 * @param {string} city - Nombre de la ciudad a consultar.
 * Ejemplo: "Mazatlan", "Paris", "Tokyo"
 *
 * @returns {Promise<Object>} Promesa que resuelve a un objeto con la información del clima:
 * {
 *   name: string,         // Nombre de la ciudad
 *   country: string,      // País
 *   temperature: number,  // Temperatura en °C
 *   description: string   // Descripción del clima
 * }
 *
 * @throws {Error} Si:
 * - El nombre de la ciudad es inválido o está vacío
 * - La ciudad no es encontrada
 * - Ocurre un error en la API o en la red
 *
 * @example
 * // Ejemplo de uso:
 * getWeatherData("Mazatlan")
 *   .then(data => {
 *     console.log(data);
 *     // {
 *     //   name: "Mazatlan",
 *     //   country: "Mexico",
 *     //   temperature: 28,
 *     //   description: "Cielo despejado"
 *     // }
 *   })
 *   .catch(error => {
 *     console.error(error.message);
 *   });
 *
 * @notes
 * - Requiere conexión a internet
 * - Utiliza la API pública de Open-Meteo (sin API key)
 * - La temperatura se devuelve en grados Celsius
 */
export async function getWeatherData(city) {
  try {
    if (!city || city.trim() === "") {
      throw new Error("Debes ingresar una ciudad válida");
    }

    // 🌍 1. Geocoding
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );

    if (!geoResponse.ok) {
      throw new Error("Error al obtener coordenadas");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("Ciudad no encontrada");
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // 🌦️ 2. Forecast (5 días)
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`
    );

    if (!weatherResponse.ok) {
      throw new Error("Error al obtener el pronóstico");
    }

    const weatherData = await weatherResponse.json();

    const { time, temperature_2m_max, temperature_2m_min, weathercode } =
      weatherData.daily;

    // 🧠 Traducción de códigos
    const weatherDescriptions = {
      0: "Despejado",
      1: "Mayormente despejado",
      2: "Parcialmente nublado",
      3: "Nublado",
      61: "Lluvia ligera",
      63: "Lluvia moderada",
      65: "Lluvia fuerte",
      80: "Chubascos",
      95: "Tormenta"
    };

    // 📅 Formatear 5 días
    const forecast = time.slice(0, 5).map((date, index) => ({
      date,
      maxTemp: temperature_2m_max[index],
      minTemp: temperature_2m_min[index],
      description:
        weatherDescriptions[weathercode[index]] || "Clima desconocido"
    }));

    return {
      name,
      country,
      forecast
    };

  } catch (error) {
    console.error(error);
    throw error;
  }
}