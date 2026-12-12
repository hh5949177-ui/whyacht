"use client";

import { Phone, Video, MoreVertical, PhoneIncoming, PhoneOutgoing, PhoneMissed } from "lucide-react";

export default function CallsPage() {
  const calls = [
    {
      id: "1",
      name: "Mamak",
      type: "video" as const,
      direction: "outgoing" as const,
      status: "answered" as const,
      time: "8 Desember 11.32",
    },
    {
      id: "2",
      name: "Mamak",
      type: "video" as const,
      direction: "incoming" as const,
      status: "missed" as const,
      time: "8 Desember 11.31",
      note: "Dihentikan oleh mode Jangan Ganggu",
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Panggilan</h1>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-full hover:bg-muted transition">
              <Phone size={20} />
            </button>
            <button className="p-2 rounded-full hover:bg-muted transition">
              <MoreVertical size={22} />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mt-3">
          <button className="px-4 py-1.5 rounded-full bg-primary/15 text-primary text-sm font-medium">
            Terbaru
          </button>
          <button className="px-4 py-1.5 rounded-full text-muted-foreground text-sm font-medium hover:bg-muted transition">
            Favorit
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        {calls.map((call) => (
          <div
            key={call.id}
            className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition"
          >
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center shrink-0">
              <span className="text-lg font-semibold text-muted-foreground">
                {call.name.charAt(0)}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <h3
                className={`font-semibold ${
                  call.status === "missed" ? "text-danger" : ""
                }`}
              >
                {call.name}
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                {call.status === "missed" ? (
                  <PhoneMissed size={14} className="text-danger" />
                ) : call.direction === "outgoing" ? (
                  <PhoneOutgoing size={14} className="text-success" />
                ) : (
                  <PhoneIncoming size={14} className="text-success" />
                )}
                <span className="text-sm text-muted-foreground">{call.time}</span>
              </div>
              {call.note && (
                <p className="text-xs text-muted-foreground mt-0.5">{call.note}</p>
              )}
            </div>

            <button className="p-2 rounded-full hover:bg-muted transition text-primary">
              {call.type === "video" ? <Video size={20} /> : <Phone size={20} />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
