"use client";

import { useState, useEffect } from "react";
import {
  User,
  Bell,
  Lock,
  Palette,
  HelpCircle,
  LogOut,
  ChevronRight,
  Shield,
  Globe,
  Database,
  Smartphone,
  Key,
  MessageSquare,
  Star,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const THEMES = [
  { id: "whyachat", name: "whyachat Noir", color: "#ffffff" },
  { id: "ios-dark", name: "iOS Dark", color: "#0a84ff" },
  { id: "ios-light", name: "iOS Light", color: "#007aff" },
  { id: "whatsapp-dark", name: "WhatsApp Dark", color: "#00a884" },
  { id: "whatsapp-light", name: "WhatsApp Light", color: "#00a884" },
  { id: "liquid-glass", name: "Liquid Glass", color: "#a78bfa" },
  { id: "material-you", name: "Material You", color: "#d0bcff" },
  { id: "oled-black", name: "OLED Black", color: "#25d366" },
  { id: "neon-cyber", name: "Neon Cyber", color: "#00f5ff" },
  { id: "midnight-purple", name: "Midnight Purple", color: "#8b5cf6" },
  { id: "ocean-blue", name: "Ocean Blue", color: "#3b82f6" },
  { id: "forest-green", name: "Forest Green", color: "#22c55e" },
  { id: "sunset-orange", name: "Sunset Orange", color: "#f97316" },
  { id: "rose-gold", name: "Rose Gold", color: "#f43f5e" },
  { id: "slate", name: "Slate", color: "#64748b" },
  { id: "emerald", name: "Emerald", color: "#10b981" },
  { id: "indigo", name: "Indigo", color: "#6366f1" },
  { id: "amber", name: "Amber", color: "#f59e0b" },
  { id: "cyan", name: "Cyan", color: "#06b6d4" },
  { id: "fuchsia", name: "Fuchsia", color: "#d946ef" },
  { id: "lime", name: "Lime", color: "#84cc16" },
  { id: "sky", name: "Sky", color: "#0ea5e9" },
  { id: "violet", name: "Violet", color: "#7c3aed" },
  { id: "crimson", name: "Crimson", color: "#ef4444" },
  { id: "teal", name: "Teal", color: "#14b8a6" },
  { id: "pink", name: "Pink", color: "#ec4899" },
  { id: "golden", name: "Golden", color: "#eab308" },
  { id: "blue-gray", name: "Blue Gray", color: "#475569" },
  { id: "deep-ocean", name: "Deep Ocean", color: "#1e3a5f" },
  { id: "sakura", name: "Sakura", color: "#f9a8d4" },
  { id: "mocha", name: "Mocha", color: "#a18072" },
  { id: "nord", name: "Nord", color: "#88c0d0" },
  { id: "dracula", name: "Dracula", color: "#bd93f9" },
  { id: "monokai", name: "Monokai", color: "#f92672" },
  { id: "solarized", name: "Solarized", color: "#268bd2" },
  { id: "gruvbox", name: "Gruvbox", color: "#fabd2f" },
  { id: "catppuccin", name: "Catppuccin", color: "#cba6f7" },
  { id: "tokyo-night", name: "Tokyo Night", color: "#7aa2f7" },
  { id: "one-dark", name: "One Dark", color: "#61afef" },
];

export default function ProfilePage() {
  const [showThemes, setShowThemes] = useState(false);
  const [currentTheme, setCurrentTheme] = useState("whyachat");
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) {
      setCurrentTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  const applyTheme = (themeId: string) => {
    setCurrentTheme(themeId);
    document.documentElement.setAttribute("data-theme", themeId);
    localStorage.setItem("theme", themeId);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const settings = [
    { icon: User, label: "Akun", desc: "Privasi, keamanan, ubah nomor" },
    { icon: Lock, label: "Privasi", desc: "Blokir, pesan sementara, status" },
    { icon: Shield, label: "Keamanan", desc: "Verifikasi dua langkah, kunci aplikasi" },
    { icon: Bell, label: "Notifikasi", desc: "Pesan, grup, dan panggilan" },
    {
      icon: Palette,
      label: "Tema & Tampilan",
      desc: "whyachat Noir, iOS Dark & Light, dan 35+ tema lainnya",
      action: () => setShowThemes(true),
    },
    { icon: MessageSquare, label: "Obrolan", desc: "Tema obrolan, wallpaper, riwayat" },
    { icon: Database, label: "Penyimpanan & Data", desc: "Penggunaan jaringan, unduh otomatis" },
    { icon: Globe, label: "Bahasa", desc: "Bahasa aplikasi" },
    { icon: Smartphone, label: "Perangkat Tertaut", desc: "Kelola perangkat yang terhubung" },
    { icon: Key, label: "Akun & Verifikasi", desc: "Centang biru, role, status akun" },
    { icon: Star, label: "Berbintang", desc: "Pesan dan kontak berbintang" },
    { icon: HelpCircle, label: "Bantuan", desc: "Pusat bantuan, hubungi kami" },
  ];

  if (showThemes) {
    return (
      <div className="flex flex-col h-full">
        <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => setShowThemes(false)}
            className="p-2 -ml-2 rounded-full hover:bg-muted transition text-xl"
          >
            ←
          </button>
          <h1 className="text-xl font-bold">Pilih Tema ({THEMES.length})</h1>
        </header>

        <div className="p-4 grid grid-cols-2 gap-3 overflow-y-auto pb-8">
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              onClick={() => applyTheme(theme.id)}
              className={cn(
                "relative p-4 rounded-2xl border-2 transition-all text-left",
                currentTheme === theme.id
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-muted-foreground/50"
              )}
            >
              <div
                className={cn("w-10 h-10 rounded-full mb-3 shadow-lg", currentTheme === theme.id && "wa-pulse")}
                style={{ backgroundColor: theme.color }}
              />
              <p className="font-medium text-sm">{theme.name}</p>
              {currentTheme === theme.id && (
                <span className="absolute top-2 right-2 text-primary text-xs font-bold">
                  ✓
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border px-4 py-3">
        <h1 className="text-2xl font-bold">Profil</h1>
      </header>

      <div className="px-4 py-6 flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center overflow-hidden border-2 border-primary/30">
          <User size={36} className="text-muted-foreground" />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold">Pengguna</h2>
          <p className="text-sm text-muted-foreground">Ketuk untuk melihat profil</p>
        </div>
        <button className="text-primary text-sm font-medium">Edit</button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 pb-4">
        {settings.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              onClick={item.action}
              className="w-full flex items-center gap-4 px-3 py-3.5 rounded-xl hover:bg-muted/60 transition text-left"
            >
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                <Icon size={20} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium">{item.label}</p>
                <p className="text-sm text-muted-foreground truncate">{item.desc}</p>
              </div>
              <ChevronRight size={18} className="text-muted-foreground shrink-0" />
            </button>
          );
        })}

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-3 py-3.5 rounded-xl hover:bg-danger/10 transition text-left mt-2 text-danger"
        >
          <div className="w-10 h-10 rounded-full bg-danger/10 flex items-center justify-center shrink-0">
            <LogOut size={20} />
          </div>
          <div className="flex-1">
            <p className="font-medium">Keluar</p>
            <p className="text-sm opacity-70">Logout dari akun ini</p>
          </div>
        </button>
      </div>
    </div>
  );
}
