const QUESTIONS = [
  "What are the best tourist places in Sri Lanka?", "Suggest beaches in Sri Lanka.",
  "What are the best places to visit in Kandy?", "Recommend budget-friendly destinations.",
  "What are the best hiking destinations?",
];

export default function SuggestedQuestions({ onPick, disabled }: { onPick: (q: string) => void; disabled: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {QUESTIONS.map((q) => (
        <button key={q} onClick={() => onPick(q)} disabled={disabled} className="rounded-full border border-lagoon/40 px-4 py-2 text-left text-sm text-lagoon hover:bg-mist disabled:opacity-40">
          {q}
        </button>
      ))}
    </div>
  );
}
