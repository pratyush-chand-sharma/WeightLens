import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ScanResult, InferenceStatus } from "../types";
import { runInference } from "../services/inference";

interface ScanStore {
  scans: ScanResult[];
  currentScan: ScanResult | null;
  inferenceStatus: InferenceStatus;
  error: string | null;

  runScan: (imageUri: string) => Promise<ScanResult>;
  saveScan: (scan: ScanResult) => void;
  deleteScan: (id: string) => void;
  toggleFavorite: (id: string) => void;
  clearHistory: () => void;
  setError: (err: string | null) => void;
}

export const useScanStore = create<ScanStore>()(
  persist(
    (set, get) => ({
      scans: [],
      currentScan: null,
      inferenceStatus: "idle",
      error: null,

      runScan: async (imageUri: string) => {
        set({ inferenceStatus: "processing", error: null });

        try {
          const result = await runInference(imageUri);

          const scan: ScanResult = {
            id: `scan_${Date.now()}`,
            timestamp: Date.now(),
            imageUri,
            category: result.category,
            categoryConfidence: result.categoryConfidence,
            properties: result.properties,
            isFavorite: false,
          };

          set({ currentScan: scan, inferenceStatus: "complete" });
          return scan;
        } catch (err) {
          const message = err instanceof Error ? err.message : "Inference failed";
          set({ inferenceStatus: "error", error: message });
          throw err;
        }
      },

      saveScan: (scan) => {
        set((s) => ({ scans: [scan, ...s.scans].slice(0, 500) }));
      },

      deleteScan: (id) => {
        set((s) => ({ scans: s.scans.filter((scan) => scan.id !== id) }));
      },

      toggleFavorite: (id) => {
        set((s) => ({
          scans: s.scans.map((scan) =>
            scan.id === id ? { ...scan, isFavorite: !scan.isFavorite } : scan
          ),
        }));
      },

      clearHistory: () => set({ scans: [] }),
      setError: (err) => set({ error: err }),
    }),
    {
      name: "weightlens-storage",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ scans: state.scans }),
    }
  )
);
