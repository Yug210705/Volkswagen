import type { WeatherData } from "@shared/schema";

const OPENWEATHER_API_KEY = process.env.OPENWEATHERMAP_API_KEY;
const OPENWEATHER_BASE_URL = "https://api.openweathermap.org/data/2.5";

export class WeatherService {
  private defaultLat = 52.52;
  private defaultLon = 13.405;

  async getCurrentWeather(lat?: number, lon?: number): Promise<WeatherData> {
    const latitude = lat || this.defaultLat;
    const longitude = lon || this.defaultLon;

    try {
      const url = `${OPENWEATHER_BASE_URL}/weather?lat=${latitude}&lon=${longitude}&appid=${OPENWEATHER_API_KEY}&units=metric`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`OpenWeatherMap API error: ${response.status}`);
      }

      const data = await response.json();

      return {
        timestamp: Date.now(),
        temperature: data.main.temp,
        humidity: data.main.humidity,
        visibility: data.visibility,
        windSpeed: data.wind.speed,
        pressure: data.main.pressure,
        description: data.weather[0].description,
        location: data.name || "Berlin",
      };
    } catch (error) {
      console.error("Error fetching weather data:", error);
      return this.getMockWeatherData();
    }
  }

  private getMockWeatherData(): WeatherData {
    return {
      timestamp: Date.now(),
      temperature: 8 + Math.random() * 5,
      humidity: 75 + Math.random() * 15,
      visibility: 5000 + Math.random() * 5000,
      windSpeed: 3 + Math.random() * 4,
      pressure: 1013,
      description: "cloudy",
      location: "Berlin",
    };
  }
}
