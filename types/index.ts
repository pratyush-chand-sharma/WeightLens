export interface PhysicalProperties {
  weightG: number;
  volumeCm3: number;
  densityGcm3: number;
  weightConfidence: [number, number];   // [min, max] 80% CI
  volumeConfidence: [number, number];
  densityConfidence: [number, number];
}

export interface ScanResult {
  id: string;                           // UUID
  timestamp: number;                    // Unix ms
  imageUri: string;                     // local file URI
  category: string;                     // "apple", "book", etc.
  categoryConfidence: number;           // 0–1
  properties: PhysicalProperties;
  notes?: string;
  isFavorite: boolean;
}

export interface AppSettings {
  units: "metric" | "imperial";
  modelAccuracy: "fast" | "balanced" | "accurate";
  showConfidenceIntervals: boolean;
  enableHaptics: boolean;
  enableDepthEstimation: boolean;
}

export type InferenceStatus =
  | "idle"
  | "loading_model"
  | "model_ready"
  | "processing"
  | "complete"
  | "error";

export interface ModelInfo {
  name: string;
  version: string;
  sizeKb: number;
  inputShape: [number, number, number];
  classes: string[];
  densityTable: Record<string, number>;
}
