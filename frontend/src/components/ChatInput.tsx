import { Send } from "lucide-react";

interface Props { value: string; onChange: (v: string) => void; onSend: () => void; disabled: boolean }

export default function ChatInput({ value, onChange, onSend, disabled }: Props) {
  return (
    <div className="flex items-end gap-2 border-t border-ink/10 p-3">
      <textarea
        aria-label="Your message" rows={2} maxLength={1000} value={value} placeholder="Ask about places, budgets or hikes"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); onSend(); }
        }}
        className="flex-1 resize-none rounded-xl border border-ink/20 px-4 py-2 focus:outline-2 focus:outline-lagoon"
      />
      <button onClick={onSend} disabled={disabled || !value.trim()} aria-label="Send" className="rounded-xl bg-saffron p-4 disabled:opacity-40">
        <Send size={20} aria-hidden />
      </button>
    </div>
  );
}
