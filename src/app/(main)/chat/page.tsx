"use client";

import Link from "next/link";
import { Search, MoreVertical, MessageSquarePlus } from "lucide-react";

export default function ChatPage() {
  // Placeholder data - nanti diganti dengan data real dari Supabase
  const chats = [
    {
      id: "1",
      name: "FAMILY VELASTRA",
      lastMessage: "Anda: 2 foto",
      time: "17.06",
      unread: 0,
      avatar: null,
      isGroup: true,
    },
    {
      id: "2",
      name: "+62 831-1323-3471",
      lastMessage: "haiiiii",
      time: "16.36",
      unread: 0,
      avatar: null,
    },
    {
      id: "3",
      name: "VALERIA XML • MENYAMBUT TAHUN BARU",
      lastMessage: "~ introvert 😎: .menu",
      time: "16.32",
      unread: 67,
      avatar: null,
      isGroup: true,
    },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl font-bold">ChatVerse</h1>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full hover:bg-muted transition">
              <MessageSquarePlus size={22} />
            </button>
            <button className="p-2 rounded-full hover:bg-muted transition">
              <MoreVertical size={22} />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Tanya Meta AI atau cari"
            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-muted border-none focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
          />
        </div>
      </header>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <Link
            key={chat.id}
            href={`/chat/${chat.id}`}
            className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition active:bg-muted"
          >
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center shrink-0 overflow-hidden">
              {chat.avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={chat.avatar} alt="" className="w-full h-full object-cover" />
              ) : (
                <span className="text-lg font-semibold text-muted-foreground">
                  {chat.name.charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold truncate">{chat.name}</h3>
                <span className="text-xs text-muted-foreground shrink-0">
                  {chat.time}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 mt-0.5">
                <p className="text-sm text-muted-foreground truncate">
                  {chat.lastMessage}
                </p>
                {chat.unread > 0 && (
                  <span className="bg-primary text-primary-foreground text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5">
                    {chat.unread}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
