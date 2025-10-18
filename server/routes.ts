import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { WeatherService } from "./services/weatherService";
import { FogPredictionService } from "./services/fogPredictionService";

const weatherService = new WeatherService();
const fogService = new FogPredictionService();

let weatherUpdateInterval: NodeJS.Timeout;
let predictionUpdateInterval: NodeJS.Timeout;

async function updateWeatherData() {
  try {
    const weatherData = await weatherService.getCurrentWeather();
    await storage.setWeatherData(weatherData);
    await storage.addWeatherHistory(weatherData);

    const classicalPrediction = fogService.predictFog(weatherData, "classical");
    const quantumPrediction = fogService.predictFog(weatherData, "quantum");

    await storage.setPrediction("classical", classicalPrediction);
    await storage.setPrediction("quantum", quantumPrediction);

    await storage.addHistory({
      timestamp: Date.now(),
      classicalProbability: classicalPrediction.probability,
      quantumProbability: quantumPrediction.probability,
    });

    const classicalMetrics = fogService.calculateMetrics("classical");
    const quantumMetrics = fogService.calculateMetrics("quantum");

    await storage.setMetrics("classical", {
      modelType: "classical",
      ...classicalMetrics,
      lastUpdated: Date.now(),
    });

    await storage.setMetrics("quantum", {
      modelType: "quantum",
      ...quantumMetrics,
      lastUpdated: Date.now(),
    });
  } catch (error) {
    console.error("Error updating weather data:", error);
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  await updateWeatherData();

  weatherUpdateInterval = setInterval(updateWeatherData, 30000);

  app.get("/api/weather", async (req, res) => {
    try {
      const current = await storage.getWeatherData();
      const history = await storage.getWeatherHistory();

      if (!current) {
        return res.status(404).json({ error: "No weather data available" });
      }

      res.json({
        current,
        history,
      });
    } catch (error) {
      console.error("Error fetching weather:", error);
      res.status(500).json({ error: "Failed to fetch weather data" });
    }
  });

  app.get("/api/predict", async (req, res) => {
    try {
      const modelType = (req.query.model as string) || "quantum";

      if (modelType !== "classical" && modelType !== "quantum") {
        return res.status(400).json({ error: "Invalid model type" });
      }

      const classical = await storage.getPrediction("classical");
      const quantum = await storage.getPrediction("quantum");

      if (!classical || !quantum) {
        return res.status(404).json({ error: "No prediction data available" });
      }

      res.json({
        classical,
        quantum,
        activeModel: modelType,
      });
    } catch (error) {
      console.error("Error fetching predictions:", error);
      res.status(500).json({ error: "Failed to fetch predictions" });
    }
  });

  app.get("/api/metrics", async (req, res) => {
    try {
      const classical = await storage.getMetrics("classical");
      const quantum = await storage.getMetrics("quantum");

      if (!classical || !quantum) {
        return res.status(404).json({ error: "No metrics data available" });
      }

      const improvement = {
        accuracy: quantum.accuracy - classical.accuracy,
        rmse: ((classical.rmse - quantum.rmse) / classical.rmse) * 100,
        inferenceTime: ((classical.inferenceTime - quantum.inferenceTime) / classical.inferenceTime) * 100,
      };

      res.json({
        classical,
        quantum,
        improvement,
      });
    } catch (error) {
      console.error("Error fetching metrics:", error);
      res.status(500).json({ error: "Failed to fetch metrics" });
    }
  });

  app.get("/api/history", async (req, res) => {
    try {
      const history = await storage.getHistory();
      res.json(history);
    } catch (error) {
      console.error("Error fetching history:", error);
      res.status(500).json({ error: "Failed to fetch history" });
    }
  });

  const httpServer = createServer(app);

  httpServer.on("close", () => {
    if (weatherUpdateInterval) clearInterval(weatherUpdateInterval);
    if (predictionUpdateInterval) clearInterval(predictionUpdateInterval);
  });

  return httpServer;
}
