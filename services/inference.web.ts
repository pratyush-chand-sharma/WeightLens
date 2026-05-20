import { PhysicalProperties } from "../types";

let _modelLoaded = false;

export async function loadModels(): Promise<void> {
  _modelLoaded = true;
}

export interface InferenceResult {
  category: string;
  categoryConfidence: number;
  properties: PhysicalProperties;
  inferenceTimeMs: number;
}

const CATEGORIES = [
  { name: "apple",        wRange: [150, 220], dRange: [0.72, 0.88] },
  { name: "banana",       wRange: [100, 160], dRange: [0.80, 0.95] },
  { name: "orange",       wRange: [180, 280], dRange: [0.78, 0.92] },
  { name: "water_bottle", wRange: [300, 550], dRange: [0.95, 1.05] },
  { name: "mug",          wRange: [250, 400], dRange: [1.80, 2.50] },
  { name: "book",         wRange: [200, 600], dRange: [0.70, 1.10] },
  { name: "phone",        wRange: [150, 230], dRange: [1.60, 2.20] },
  { name: "potato",       wRange: [120, 300], dRange: [1.05, 1.15] },
  { name: "tomato",       wRange: [100, 200], dRange: [0.90, 1.02] },
  { name: "ball",         wRange: [50, 450],  dRange: [0.30, 0.90] },
];

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h) + s.charCodeAt(i);
    h = h & h;
  }
  return Math.abs(h);
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

export async function runInference(imageUri: string): Promise<InferenceResult> {
  if (!_modelLoaded) {
    throw new Error("Model not loaded. Call loadModels() first.");
  }

  const startTime = Date.now();
  await new Promise((r) => setTimeout(r, 400 + Math.random() * 400));

  const h = hashString(imageUri);
  const rng = seededRandom(h);

  const catIndex = h % CATEGORIES.length;
  const cat = CATEGORIES[catIndex];

  const confidence = 0.72 + rng() * 0.25;

  const w = cat.wRange[0] + rng() * (cat.wRange[1] - cat.wRange[0]);
  const d = cat.dRange[0] + rng() * (cat.dRange[1] - cat.dRange[0]);
  const v = w / d;

  const wVar = 0.08 + rng() * 0.12;
  const vVar = 0.10 + rng() * 0.10;
  const dVar = 0.06 + rng() * 0.08;

  return {
    category: cat.name,
    categoryConfidence: Number(confidence.toFixed(2)),
    properties: {
      weightG: Number(w.toFixed(1)),
      volumeCm3: Number(v.toFixed(1)),
      densityGcm3: Number(d.toFixed(3)),
      weightConfidence: [Number((w * (1 - wVar)).toFixed(1)), Number((w * (1 + wVar)).toFixed(1))],
      volumeConfidence: [Number((v * (1 - vVar)).toFixed(1)), Number((v * (1 + vVar)).toFixed(1))],
      densityConfidence: [Number((d * (1 - dVar)).toFixed(3)), Number((d * (1 + dVar)).toFixed(3))],
    },
    inferenceTimeMs: Date.now() - startTime,
  };
}

export function isModelLoaded(): boolean {
  return _modelLoaded;
}
