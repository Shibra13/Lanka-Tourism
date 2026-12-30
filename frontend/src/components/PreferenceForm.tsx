
import { useState } from "react";

const INTERESTS = ["beach", "hiking", "culture", "history", "wildlife", "nature"];
const PRICES = ["cheap", "mid-range", "luxury"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function PreferenceForm({ onSubmit, disabled }: { onSubmit: (text: string) => void; disabled: boolean }) {
  const [interest, setInterest] = useState(INTERESTS[0]);
  const [price, setPrice] = useState(PRICES[0]);
  const [month, setMonth] = useState(MONTHS[0]);

  const fields = [
    { label: "Interest", value: interest, set: setInterest, options: INTERESTS },
    { label: "Price level", value: price, set: setPrice, options: PRICES },
    { label: "Travel month", value: month, set: setMonth, options: MONTHS },
  ];

  return (
    <div className="flex flex-wrap items-end gap-3 bg-mist p-3">
      {fields.map((f) => (
        <label key={f.label} className="flex flex-col gap-1 text-sm">
          {f.label}
          <select value={f.value} onChange={(e) => f.set(e.target.value)} className="rounded-lg border border-ink/20 bg-white p-2">
            {f.options.map((o) => <option key={o}>{o}</option>)}
          </select>
        </label>
      ))}
      <button
        disabled={disabled}
        onClick={() => onSubmit(`Suggest places. Interest: ${interest}. Price level: ${price}. Travel month: ${month}.`)}
        className="rounded-lg bg-saffron px-4 py-2 font-semibold disabled:opacity-40"
      >
        Suggest places
      </button>
    </div>
  );
}
