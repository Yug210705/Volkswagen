import type { WeatherData, FogPrediction, PerformanceMetrics, HistoricalPrediction } from "@shared/schema";

export interface IStorage {
  getWeatherData(): Promise<WeatherData | undefined>;
  setWeatherData(data: WeatherData): Promise<void>;
  getWeatherHistory(): Promise<WeatherData[]>;
  addWeatherHistory(data: WeatherData): Promise<void>;
  
  getPrediction(modelType: "classical" | "quantum"): Promise<FogPrediction | undefined>;
  setPrediction(modelType: "classical" | "quantum", prediction: FogPrediction): Promise<void>;
  
  getMetrics(modelType: "classical" | "quantum"): Promise<PerformanceMetrics | undefined>;
  setMetrics(modelType: "classical" | "quantum", metrics: PerformanceMetrics): Promise<void>;
  
  getHistory(): Promise<HistoricalPrediction[]>;
  addHistory(prediction: HistoricalPrediction): Promise<void>;
}

export class MemStorage implements IStorage {
  private currentWeather?: WeatherData;
  private weatherHistory: WeatherData[] = [];
  private predictions: Map<string, FogPrediction> = new Map();
  private metrics: Map<string, PerformanceMetrics> = new Map();
  private predictionHistory: HistoricalPrediction[] = [];

  private readonly MAX_WEATHER_HISTORY = 168; // 7 days of hourly data
  private readonly MAX_PREDICTION_HISTORY = 24; // Last 24 predictions

  async getWeatherData(): Promise<WeatherData | undefined> {
    return this.currentWeather;
  }

  async setWeatherData(data: WeatherData): Promise<void> {
    this.currentWeather = data;
  }

  async getWeatherHistory(): Promise<WeatherData[]> {
    return this.weatherHistory;
  }

  async addWeatherHistory(data: WeatherData): Promise<void> {
    this.weatherHistory.push(data);
    if (this.weatherHistory.length > this.MAX_WEATHER_HISTORY) {
      this.weatherHistory.shift();
    }
  }

  async getPrediction(modelType: "classical" | "quantum"): Promise<FogPrediction | undefined> {
    return this.predictions.get(modelType);
  }

  async setPrediction(modelType: "classical" | "quantum", prediction: FogPrediction): Promise<void> {
    this.predictions.set(modelType, prediction);
  }

  async getMetrics(modelType: "classical" | "quantum"): Promise<PerformanceMetrics | undefined> {
    return this.metrics.get(modelType);
  }

  async setMetrics(modelType: "classical" | "quantum", metrics: PerformanceMetrics): Promise<void> {
    this.metrics.set(modelType, metrics);
  }

  async getHistory(): Promise<HistoricalPrediction[]> {
    return this.predictionHistory;
  }

  async addHistory(prediction: HistoricalPrediction): Promise<void> {
    this.predictionHistory.push(prediction);
    if (this.predictionHistory.length > this.MAX_PREDICTION_HISTORY) {
      this.predictionHistory.shift();
    }
  }
}

export const storage = new MemStorage();
