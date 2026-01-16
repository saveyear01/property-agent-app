// src/services/agent.api.ts
import api from "@/services/http.service";

export const createAgent = async (data: any) => {
  const response = await api.post("/agents", data);
  return response.data;
};
