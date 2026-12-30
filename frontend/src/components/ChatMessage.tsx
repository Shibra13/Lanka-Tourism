import type { Destination, Message } from "@/types/chat";

export default function ChatMessage({ role, content, places }: Message & { places?: Destination[] }) {
  const user = role === "user";
  return (
    <div className={`flex flex-col gap-2 ${user ? "items-end" : "items-start"}`}>
      <p className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 ${user ? "bg-lagoon text-white" : "bg-mist"}`}>
        {content}
      </p>
      {places?.map((d) => (
        <div key={d.id} className="w-full max-w-[85%] rounded-xl border border-lagoon/30 p-3 text-sm">
          <h3 className="font-bold">{d.name}, {d.district}</h3>
          <p>Best time to visit: {d.best_time}</p>
        </div>
      ))}
    </div>
  );
}