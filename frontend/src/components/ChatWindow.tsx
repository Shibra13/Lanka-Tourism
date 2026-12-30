"use client";
import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { chatService, errorMessage } from "@/services/chatService";
import type { Destination, Message } from "@/types/chat";
import ChatHeader from "./ChatHeader";
import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import SuggestedQuestions from "./SuggestedQuestions";
import PreferenceForm from "./PreferenceForm";

type ChatItem = Message & { places?: Destination[] };

const KEY = "lanka-session";
const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");

export default function ChatWindow() {
  const [messages, setMessages] = useState<ChatItem[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const session = useRef("");
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = localStorage.getItem(KEY) ?? newId();
    localStorage.setItem(KEY, id);
    session.current = id;
    chatService.history(id)
      .then((h) => setMessages(h.messages))
      .catch((e) => setError(errorMessage(e)))
      .finally(() => setBusy(false));
  }, []);

  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, busy, error]);

  async function send(text: string) {
    const message = text.trim();
    if (!message || busy) return;
    setBusy(true); setError(""); setInput("");
    setMessages((m) => [...m, { role: "user", content: message }]);
    try {
      const { reply, destinations } = await chatService.send({ session_id: session.current, message });
      const places = destinations.filter((d) => reply.includes(d.name));
      setMessages((m) => [...m, { role: "assistant", content: reply, places }]);
    } catch (e) {
      // Remove the unsaved message and put it back in the box so it can be resent
      setMessages((m) => m.slice(0, -1));
      setInput(message);
      setError(errorMessage(e));
    } finally { setBusy(false); }
  }

  async function clear() {
    setBusy(true); setError("");
    try {
      await chatService.clear(session.current);
      session.current = newId();
      localStorage.setItem(KEY, session.current);
      setMessages([]);
    } catch (e) { setError(errorMessage(e)); }
    finally { setBusy(false); }
  }

  return (
    <section className="flex h-full flex-col overflow-hidden bg-white shadow-xl sm:rounded-2xl">
      <ChatHeader onClear={clear} disabled={busy || messages.length === 0} />
      <div className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
        {messages.length === 0 && !busy && (
          <div className="space-y-5 py-8">
            <h2 className="font-(family-name:--display) text-4xl font-bold">Ayubowan! Where to next?</h2>
            <p className="max-w-md">Tell me what you enjoy, your price level and when you are travelling.</p>
            <PreferenceForm onSubmit={send} disabled={busy} />
            <SuggestedQuestions onPick={send} disabled={busy} />
          </div>
        )}
        {messages.map((m, i) => <ChatMessage key={i} {...m} />)}
        {busy && <p role="status" className="flex items-center gap-2 text-lagoon"><LoaderCircle className="animate-spin" size={18} aria-hidden /> Loading</p>}
        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">{error}</p>}
        <div ref={end} />
      </div>
      <ChatInput value={input} onChange={setInput} onSend={() => send(input)} disabled={busy} />
    </section>
  );
}