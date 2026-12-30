import axios from "axios";
import type { ChatRequest, ChatResponse, Destination, HistoryResponse } from "@/types/chat";

const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000", timeout: 100_000 });

export const chatService = {
  send: async (body: ChatRequest) => (await api.post<ChatResponse>("/api/chat", body)).data,
  history: async (id: string) => (await api.get<HistoryResponse>(`/api/chat/history/${id}`)).data,
  clear: async (id: string) => { await api.delete(`/api/chat/history/${id}`); },
  destinations: async () => (await api.get<Destination[]>("/api/destinations")).data,
  destination: async (id: string) => (await api.get<Destination>(`/api/destinations/${id}`)).data,
};

export function errorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail;
    if (typeof detail === "string") return detail;
    if (!error.response) return "Can't reach the server. Check that the backend is running.";
  }
  return "Something went wrong. Please try again.";
}
