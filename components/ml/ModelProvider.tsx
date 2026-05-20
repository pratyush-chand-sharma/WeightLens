import React, { createContext, useContext, useEffect, useState } from "react";
import { loadModels, isModelLoaded } from "../../services/inference";
import { InferenceStatus } from "../../types";

interface ModelContextType {
  status: InferenceStatus;
  error: string | null;
  retry: () => void;
}

const ModelContext = createContext<ModelContextType>({
  status: "idle",
  error: null,
  retry: () => {},
});

export function ModelProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<InferenceStatus>("loading_model");
  const [error, setError] = useState<string | null>(null);

  const initializeModels = async () => {
    try {
      setStatus("loading_model");
      setError(null);
      await loadModels();
      setStatus("model_ready");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load model";
      setError(message);
      setStatus("error");
    }
  };

  useEffect(() => {
    initializeModels();
  }, []);

  return (
    <ModelContext.Provider value={{ status, error, retry: initializeModels }}>
      {children}
    </ModelContext.Provider>
  );
}

export const useModelContext = () => useContext(ModelContext);
