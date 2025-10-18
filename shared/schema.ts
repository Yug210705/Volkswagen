import { z } from "zod";

// Weather Data Schema
export const weatherDataSchema = z.object({
  timestamp: z.number(),
  temperature: z.number(),
  humidity: z.number(),
  visibility: z.number(),
  windSpeed: z.number(),
  pressure: z.number().optional(),
  description: z.string(),
  location: z.string(),
});

export type WeatherData = z.infer<typeof weatherDataSchema>;

// Fog Prediction Schema
export const fogPredictionSchema = z.object({
  timestamp: z.number(),
  probability: z.number().min(0).max(100),
  confidence: z.number().min(0).max(100),
  distance: z.number(), // distance in meters where fog is predicted
  severity: z.enum(["none", "light", "moderate", "heavy"]),
  modelType: z.enum(["classical", "quantum"]),
});

export type FogPrediction = z.infer<typeof fogPredictionSchema>;

// Performance Metrics Schema
export const performanceMetricsSchema = z.object({
  modelType: z.enum(["classical", "quantum"]),
  accuracy: z.number(),
  rmse: z.number(),
  inferenceTime: z.number(), // in milliseconds
  lastUpdated: z.number(),
});

export type PerformanceMetrics = z.infer<typeof performanceMetricsSchema>;

// Historical Prediction Schema
export const historicalPredictionSchema = z.object({
  timestamp: z.number(),
  classicalProbability: z.number(),
  quantumProbability: z.number(),
  actualFog: z.boolean().optional(),
});

export type HistoricalPrediction = z.infer<typeof historicalPredictionSchema>;

// API Response Schemas
export const weatherResponseSchema = z.object({
  current: weatherDataSchema,
  history: z.array(weatherDataSchema),
});

export type WeatherResponse = z.infer<typeof weatherResponseSchema>;

export const predictionResponseSchema = z.object({
  classical: fogPredictionSchema,
  quantum: fogPredictionSchema,
  activeModel: z.enum(["classical", "quantum"]),
});

export type PredictionResponse = z.infer<typeof predictionResponseSchema>;

export const metricsResponseSchema = z.object({
  classical: performanceMetricsSchema,
  quantum: performanceMetricsSchema,
  improvement: z.object({
    accuracy: z.number(),
    rmse: z.number(),
    inferenceTime: z.number(),
  }),
});

export type MetricsResponse = z.infer<typeof metricsResponseSchema>;
