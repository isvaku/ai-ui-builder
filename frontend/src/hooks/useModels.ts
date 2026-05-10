import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { ProviderGroup } from "../types";

export function useModels() {
  const [providers, setProviders] = useState<ProviderGroup[]>([]);
  const [selectedProvider, setSelectedProvider] = useState("anthropic");
  const [selectedModel, setSelectedModel] = useState("claude-sonnet-4-6");

  useEffect(() => {
    void api.getModels().then((data) => {
      setProviders(data);
      if (data.length > 0) {
        setSelectedProvider(data[0].provider);
        if (data[0].models.length > 0) setSelectedModel(data[0].models[0].id);
      }
    }).catch(() => {});
  }, []);

  function selectModel(modelId: string) {
    setSelectedModel(modelId);
    const group = providers.find((p) => p.models.some((m) => m.id === modelId));
    if (group) setSelectedProvider(group.provider);
  }

  return { providers, selectedProvider, selectedModel, selectModel };
}
