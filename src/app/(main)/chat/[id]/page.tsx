"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Phone,
  Video,
  MoreVertical,
  Smile,
  Paperclip,
  Send,
  FileText,
  X,
  Download,
  Star,
  Reply,
  Forward,
  Copy,
  Volume2,
  Flag,
  Trash2,
  Plus,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { formatFileSize, formatTime, cn } from "@/lib/utils";

interface ChatMessage {
  id: string;
  content: string | null;
  type: string;
  file_url: string | null;
  file_name: string | null;
  file_size: number | null;
  sender_id: string;
  created_at: string;
  is_me?: boolean;
  reactions?: { emoji: string; count: number; reacted_by_me?: boolean }[];
  deleted_for_me?: boolean;
}

const QUICK_EMOJIS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];
const MORE_EMOJIS = [
  "🔥", "👏", "🎉", "💯", "😍", "🤔", "👀", "🙌",
  "😊", "😭", "😡", "🥳", "😎", "🤩", "😴", "🤝",
  "💔", "✨", "💪", "🙈", "🍕", "☕", "🌈", "⚡",
];

export default function ChatRoomPage() {
  const params = useParams();
  const router = useRouter();
  const chatId = params.id as string;

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [chatName, setChatName] = useState("Chat");
  const [contextMsg, setContextMsg] = useState<ChatMessage | null>(null);
  const [showMoreEmoji, setShowMoreEmoji] = useState(false);
  const [recentEmojis, setRecentEmojis] = useState<string[]>(() => {
    if (typeof window !== "undefined") {
      try {
        return JSON.parse(localStorage.getItem("recent-emojis") || "[]");
      } catch {
        return [];
      }
    }
    return [];
  });

  const bottomRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const supabase = createClient();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Sample messages
  useEffect(() => {
    setMessages([
      {
        id: "1",
        content: "Hai, apa kabar?",
        type: "text",
        file_url: null,
        file_name: null,
        file_size: null,
        sender_id: "other",
        created_at: new Date(Date.now() - 60000).toISOString(),
        is_me: false,
        reactions: [{ emoji: "👍", count: 1 }],
      },
      {
        id: "2",
        content: "Baik, lagi ngoding ChatVerse 🔥",
        type: "text",
        file_url: null,
        file_name: null,
        file_size: null,
        sender_id: "me",
        created_at: new Date(Date.now() - 30000).toISOString(),
        is_me: true,
      },
      {
        id: "3",
        content: "[teks]",
        type: "text",
        file_url: null,
        file_name: null,
        file_size: null,
        sender_id: "other",
        created_at: new Date().toISOString(),
        is_me: false,
      },
    ]);
    setChatName("Contoh Percakapan");
  }, [chatId]);

  // Long press handlers
  const startLongPress = useCallback((msg: ChatMessage) => {
    longPressTimer.current = setTimeout(() => {
      setContextMsg(msg);
      setShowMoreEmoji(false);
      // Haptic feedback if available
      if (navigator.vibrate) navigator.vibrate(30);
    }, 450);
  }, []);

  const cancelLongPress = useCallback(() => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }, []);

  const closeContext = () => {
    setContextMsg(null);
    setShowMoreEmoji(false);
  };

  // Add reaction
  const addReaction = (emoji: string) => {
    if (!contextMsg) return;

    // Save to recent
    const updated = [emoji, ...recentEmojis.filter((e) => e !== emoji)].slice(0, 12);
    setRecentEmojis(updated);
    localStorage.setItem("recent-emojis", JSON.stringify(updated));

    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== contextMsg.id) return m;
        const existing = m.reactions?.find((r) => r.emoji === emoji);
        if (existing) {
          return {
            ...m,
            reactions: m.reactions!.map((r) =>
              r.emoji === emoji
                ? { ...r, count: r.count + 1, reacted_by_me: true }
                : r
            ),
          };
        }
        return {
          ...m,
          reactions: [...(m.reactions || []), { emoji, count: 1, reacted_by_me: true }],
        };
      })
    );
    closeContext();
  };

  // Delete for me only
  const deleteForMe = () => {
    if (!contextMsg) return;
    setMessages((prev) =>
      prev.map((m) =>
        m.id === contextMsg.id ? { ...m, deleted_for_me: true } : m
      )
    );
    closeContext();
  };

  // Copy text
  const copyText = async () => {
    if (contextMsg?.content) {
      await navigator.clipboard.writeText(contextMsg.content);
    }
    closeContext();
  };

  const handleSend = async () => {
    if (!text.trim() && !file) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      content: text || null,
      type: file ? "document" : "text",
      file_url: null,
      file_name: file?.name || null,
      file_size: file?.size || null,
      sender_id: "me",
      created_at: new Date().toISOString(),
      is_me: true,
    };

    setMessages((prev) => [...prev, newMsg]);
    setText("");
    setFile(null);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (selected.size > 100 * 1024 * 1024) {
      alert("Ukuran file maksimal 100MB");
      return;
    }
    setFile(selected);
  };

  const visibleMessages = messages.filter((m) => !m.deleted_for_me);

  return (
    <div className="flex flex-col h-screen bg-background relative">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border px-3 py-2.5 flex items-center gap-3">
        <button
          onClick={() => router.push("/chat")}
          className="p-1.5 rounded-full hover:bg-muted transition"
        >
          <ArrowLeft size={22} />
        </button>

        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
          <span className="font-semibold text-muted-foreground">
            {chatName.charAt(0)}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <h2 className="font-semibold truncate">{chatName}</h2>
          <p className="text-xs text-muted-foreground">online</p>
        </div>

        <div className="flex items-center gap-1">
          <button className="p-2 rounded-full hover:bg-muted transition">
            <Video size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-muted transition">
            <Phone size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-muted transition">
            <MoreVertical size={20} />
          </button>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {visibleMessages.map((msg) => (
          <div
            key={msg.id}
            className={cn("flex", msg.is_me ? "justify-end" : "justify-start")}
          >
            <div
              className={cn(
                "relative max-w-[80%] select-none",
                msg.is_me ? "items-end" : "items-start"
              )}
              onTouchStart={() => startLongPress(msg)}
              onTouchEnd={cancelLongPress}
              onTouchMove={cancelLongPress}
              onMouseDown={() => startLongPress(msg)}
              onMouseUp={cancelLongPress}
              onMouseLeave={cancelLongPress}
              onContextMenu={(e) => {
                e.preventDefault();
                setContextMsg(msg);
                setShowMoreEmoji(false);
              }}
            >
              <div
                className={cn(
                  "rounded-2xl px-3.5 py-2 shadow-sm",
                  msg.is_me
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "bg-card border border-border rounded-bl-md"
                )}
              >
                {msg.type === "document" && msg.file_name && (
                  <div className="flex items-center gap-2 mb-1.5 p-2 rounded-lg bg-black/10">
                    <FileText size={20} />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">{msg.file_name}</p>
                      {msg.file_size && (
                        <p className="text-xs opacity-70">
                          {formatFileSize(msg.file_size)}
                        </p>
                      )}
                    </div>
                    <Download size={16} />
                  </div>
                )}
                {msg.content && (
                  <p className="text-[15px] leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </p>
                )}
                <p
                  className={cn(
                    "text-[10px] mt-1 text-right",
                    msg.is_me ? "opacity-70" : "text-muted-foreground"
                  )}
                >
                  {formatTime(msg.created_at)}
                </p>
              </div>

              {/* Reaction badges under bubble */}
              {msg.reactions && msg.reactions.length > 0 && (
                <div
                  className={cn(
                    "flex gap-1 mt-1",
                    msg.is_me ? "justify-end" : "justify-start"
                  )}
                >
                  {msg.reactions.map((r) => (
                    <span
                      key={r.emoji}
                      className="inline-flex items-center gap-0.5 bg-card border border-border rounded-full px-1.5 py-0.5 text-xs shadow-sm"
                    >
                      {r.emoji}
                      {r.count > 1 && (
                        <span className="text-muted-foreground">{r.count}</span>
                      )}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* File preview */}
      {file && (
        <div className="px-3 py-2 bg-muted/50 border-t border-border flex items-center gap-3">
          <FileText size={20} className="text-primary" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{file.name}</p>
            <p className="text-xs text-muted-foreground">
              {formatFileSize(file.size)}
            </p>
          </div>
          <button
            onClick={() => setFile(null)}
            className="p-1.5 rounded-full hover:bg-muted"
          >
            <X size={18} />
          </button>
        </div>
      )}

      {/* Input */}
      <div className="sticky bottom-0 bg-card border-t border-border px-3 py-2.5 pb-safe">
        <div className="flex items-end gap-2">
          <button className="p-2.5 rounded-full hover:bg-muted transition shrink-0">
            <Smile size={22} className="text-muted-foreground" />
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2.5 rounded-full hover:bg-muted transition shrink-0"
          >
            <Paperclip size={22} className="text-muted-foreground" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={handleFileSelect}
            accept="*/*"
          />

          <div className="flex-1">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ketik pesan"
              rows={1}
              className="w-full max-h-32 px-4 py-2.5 rounded-3xl bg-muted border-none focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none text-[15px]"
            />
          </div>

          <button
            onClick={handleSend}
            disabled={!text.trim() && !file}
            className="p-2.5 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition disabled:opacity-40 shrink-0"
          >
            <Send size={20} />
          </button>
        </div>
      </div>

      {/* ========== CONTEXT MENU (Long Press) ========== */}
      {contextMsg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px]"
          onClick={closeContext}
        >
          <div
            className="flex flex-col items-center gap-3 max-w-[300px] w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Preview of the message being acted on */}
            <div
              className={cn(
                "rounded-2xl px-3.5 py-2 shadow-lg max-w-full",
                contextMsg.is_me
                  ? "bg-primary text-primary-foreground self-end"
                  : "bg-card border border-border self-start"
              )}
            >
              <p className="text-[15px] line-clamp-3">
                {contextMsg.content || contextMsg.file_name || "Pesan"}
              </p>
              <p className="text-[10px] mt-1 opacity-70 text-right">
                {formatTime(contextMsg.created_at)}
              </p>
            </div>

            {/* Quick Reactions row */}
            <div className="bg-[#1f2c34] rounded-full px-2 py-1.5 flex items-center gap-1 shadow-xl overflow-hidden">
              {/* Recent / history (swipeable area) */}
              {recentEmojis.length > 0 && (
                <div className="flex items-center gap-1 overflow-x-auto max-w-[100px] scrollbar-none pr-1 border-r border-white/10 mr-1">
                  {recentEmojis.slice(0, 4).map((e) => (
                    <button
                      key={`recent-${e}`}
                      onClick={() => addReaction(e)}
                      className="text-xl hover:scale-125 transition-transform p-1 shrink-0"
                    >
                      {e}
                    </button>
                  ))}
                </div>
              )}

              {/* Main quick emojis */}
              {QUICK_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => addReaction(emoji)}
                  className="text-2xl hover:scale-125 transition-transform p-1.5"
                >
                  {emoji}
                </button>
              ))}

              {/* + button for more emojis */}
              <button
                onClick={() => setShowMoreEmoji((v) => !v)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition shrink-0"
              >
                <Plus size={16} className="text-white" />
              </button>
            </div>

            {/* Expanded emoji panel */}
            {showMoreEmoji && (
              <div className="bg-[#1f2c34] rounded-2xl p-3 shadow-xl w-full max-h-40 overflow-y-auto">
                {/* Recent history (horizontal scroll) */}
                {recentEmojis.length > 0 && (
                  <>
                    <p className="text-[11px] text-white/50 mb-1.5 px-1">
                      Baru digunakan
                    </p>
                    <div className="flex gap-1 overflow-x-auto pb-2 mb-2 scrollbar-none">
                      {recentEmojis.map((e) => (
                        <button
                          key={`hist-${e}`}
                          onClick={() => addReaction(e)}
                          className="text-2xl hover:scale-110 transition-transform p-1.5 shrink-0"
                        >
                          {e}
                        </button>
                      ))}
                    </div>
                  </>
                )}
                <p className="text-[11px] text-white/50 mb-1.5 px-1">Semua</p>
                <div className="grid grid-cols-8 gap-1">
                  {MORE_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => addReaction(emoji)}
                      className="text-2xl hover:scale-110 transition-transform p-1"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Action Menu */}
            <div className="bg-[#1f2c34] rounded-2xl overflow-hidden shadow-xl w-full">
              <MenuItem
                icon={<Star size={18} />}
                label="Beri Bintang"
                onClick={closeContext}
              />
              <MenuItem
                icon={<Reply size={18} />}
                label="Balas"
                onClick={closeContext}
              />
              <MenuItem
                icon={<Forward size={18} />}
                label="Teruskan"
                onClick={closeContext}
              />
              <MenuItem
                icon={<Copy size={18} />}
                label="Salin"
                onClick={copyText}
              />
              <MenuItem
                icon={<Volume2 size={18} />}
                label="Ucapkan"
                onClick={closeContext}
              />
              <MenuItem
                icon={<Flag size={18} />}
                label="Laporkan"
                onClick={closeContext}
              />
              <MenuItem
                icon={<Trash2 size={18} className="text-red-400" />}
                label="Hapus"
                labelClass="text-red-400"
                onClick={deleteForMe}
                isLast
              />
            </div>

            {/* Small note under delete */}
            <p className="text-[11px] text-white/40 text-center -mt-1">
              Hapus hanya untuk kamu • orang lain tetap melihat pesan
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuItem({
  icon,
  label,
  onClick,
  labelClass,
  isLast,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  labelClass?: string;
  isLast?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center justify-between px-4 py-3.5 hover:bg-white/5 transition text-left",
        !isLast && "border-b border-white/5"
      )}
    >
      <span className={cn("text-[15px] font-medium text-white", labelClass)}>
        {label}
      </span>
      <span className="text-white/70">{icon}</span>
    </button>
  );
}
