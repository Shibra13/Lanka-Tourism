import { Palmtree, Trash2 } from "lucide-react";

export default function ChatHeader({ onClear, disabled }: { onClear: () => void; disabled: boolean }) {
  return (
    <header className="flex items-center gap-3 border-b-4 border-saffron bg-maroon px-4 py-3 text-white">
      <Palmtree aria-hidden />
      <h1 className="flex-1 font-(family-name:--display) text-xl font-bold">Sri Lanka travel guide</h1>
      <button onClick={onClear} disabled={disabled} className="flex items-center gap-1 rounded-lg p-2 text-sm hover:bg-white/10 disabled:opacity-40">
        <Trash2 size={16} aria-hidden /> Clear chat
      </button>
    </header>
  );
}
