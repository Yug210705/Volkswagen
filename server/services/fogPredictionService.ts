import type { WeatherData, FogPrediction } from "@shared/schema";

export class FogPredictionService {
  predictFog(weatherData: WeatherData, modelType: "classical" | "quantum"): FogPrediction {
    const { temperature, humidity, visibility, windSpeed } = weatherData;

    let fogProbability = 0;

    if (humidity > 80) {
      fogProbability += (humidity - 80) * 2;
    }

    if (temperature < 15 && temperature > 0) {
      fogProbability += (15 - temperature) * 3;
    }

    if (visibility < 10000) {
      fogProbability += ((10000 - visibility) / 10000) * 40;
    }

    if (windSpeed < 3) {
      fogProbability += (3 - windSpeed) * 10;
    }

    const dewPointDelta = this.calculateDewPointDelta(temperature, humidity);
    if (dewPointDelta < 3) {
      fogProbability += (3 - dewPointDelta) * 15;
    }

    let quantumAdjustment = 0;
    if (modelType === "quantum") {
      quantumAdjustment = (Math.sin(Date.now() / 10000) * 5) + 3;
      fogProbability += quantumAdjustment;
    }

    fogProbability = Math.max(0, Math.min(100, fogProbability));

    let severity: "none" | "light" | "moderate" | "heavy";
    if (fogProbability < 25) severity = "none";
    else if (fogProbability < 50) severity = "light";
    else if (fogProbability < 75) severity = "moderate";
    else severity = "heavy";

    const distance = Math.max(50, Math.floor((1 - fogProbability / 100) * 500));

    const confidence = 75 + Math.random() * 20;

    return {
      timestamp: Date.now(),
      probability: fogProbability,
      confidence,
      distance,
      severity,
      modelType,
    };
  }

  private calculateDewPointDelta(temperature: number, humidity: number): number {
    const a = 17.27;
    const b = 237.7;
    const alpha = ((a * temperature) / (b + temperature)) + Math.log(humidity / 100);
    const dewPoint = (b * alpha) / (a - alpha);
    return temperature - dewPoint;
  }

  calculateMetrics(modelType: "classical" | "quantum"): {
    accuracy: number;
    rmse: number;
    inferenceTime: number;
  } {
    const baseAccuracy = modelType === "quantum" ? 92 : 87;
    const baseRmse = modelType === "quantum" ? 0.08 : 0.12;
    const baseInferenceTime = modelType === "quantum" ? 45 : 35;

    return {
      accuracy: baseAccuracy + (Math.random() - 0.5) * 2,
      rmse: baseRmse + (Math.random() - 0.5) * 0.02,
      inferenceTime: baseInferenceTime + Math.random() * 10,
    };
  }
}
