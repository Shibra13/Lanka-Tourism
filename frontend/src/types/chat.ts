export interface Message { role: "user" | "assistant"; content: string }
export interface Destination {
  id: string; name: string; district: string; categories: string[];
  budget: "low" | "medium" | "high"; description: string; best_time: string;
}
export interface ChatRequest { session_id: string; message: string }
export interface ChatResponse { reply: string; destinations: Destination[] }
export interface HistoryResponse { session_id: string; messages: Message[] }
