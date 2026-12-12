"use client";

import { useState } from "react";
import {
  Users,
  Search,
  Shield,
  Ban,
  AlertTriangle,
  CheckCircle,
  XCircle,
  MoreVertical,
  Scale,
  MessageSquare,
  LayoutDashboard,
} from "lucide-react";
import { ROLES } from "@/lib/themes";
import { cn } from "@/lib/utils";

// Placeholder data
const mockUsers = [
  {
    id: "1",
    display_name: "Ahmad Rizki",
    username: "ahmadrizki",
    email: "ahmad@email.com",
    is_verified: true,
    role: "verified",
    warning_count: 0,
    is_suspended: false,
    created_at: "2025-11-12",
  },
  {
    id: "2",
    display_name: "Siti Nurhaliza",
    username: "sitinur",
    email: "siti@email.com",
    is_verified: false,
    role: "user",
    warning_count: 2,
    is_suspended: false,
    created_at: "2025-12-01",
  },
  {
    id: "3",
    display_name: "Budi Santoso",
    username: "budisan",
    email: "budi@email.com",
    is_verified: false,
    role: "suspended",
    warning_count: 5,
    is_suspended: true,
    created_at: "2025-10-20",
  },
];

const mockAppeals = [
  {
    id: "a1",
    user: "Budi Santoso",
    type: "account",
    reason: "Saya tidak melakukan pelanggaran, mohon ditinjau ulang.",
    status: "pending",
    created_at: "2025-12-09",
  },
];

export default function AdminPanelPage() {
  const [tab, setTab] = useState<"users" | "appeals" | "stats">("users");
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<typeof mockUsers[0] | null>(null);

  const filtered = mockUsers.filter(
    (u) =>
      u.display_name.toLowerCase().includes(search.toLowerCase()) ||
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar + Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Shield className="text-primary" size={24} />
          <h1 className="text-xl font-bold">Admin Panel</h1>
        </div>
        <div className="text-sm text-muted-foreground">ChatVerse Control</div>
      </header>

      <div className="flex">
        {/* Side nav */}
        <aside className="w-56 border-r border-border min-h-[calc(100vh-57px)] p-3 hidden md:block">
          <nav className="space-y-1">
            {[
              { id: "users", label: "Semua Akun", icon: Users },
              { id: "appeals", label: "Banding", icon: Scale },
              { id: "stats", label: "Statistik", icon: LayoutDashboard },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id as any)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition",
                    tab === item.id
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-4 md:p-6">
          {tab === "users" && (
            <>
              <div className="flex items-center gap-3 mb-6">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Cari akun (nama / username / email)"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted border-none focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                  />
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 text-muted-foreground">
                    <tr>
                      <th className="text-left px-4 py-3 font-medium">Pengguna</th>
                      <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Role</th>
                      <th className="text-left px-4 py-3 font-medium">Status</th>
                      <th className="text-left px-4 py-3 font-medium">Peringatan</th>
                      <th className="text-right px-4 py-3 font-medium">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((user) => {
                      const roleInfo = ROLES.find((r) => r.name === user.role);
                      return (
                        <tr
                          key={user.id}
                          className="border-t border-border hover:bg-muted/30 transition"
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center font-semibold text-muted-foreground">
                                {user.display_name.charAt(0)}
                              </div>
                              <div>
                                <div className="font-medium flex items-center gap-1.5">
                                  {user.display_name}
                                  {user.is_verified && (
                                    <CheckCircle size={14} className="text-blue-500" />
                                  )}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  @{user.username}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 hidden sm:table-cell">
                            <span
                              className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
                              style={{
                                backgroundColor: `${roleInfo?.color}22`,
                                color: roleInfo?.color,
                              }}
                            >
                              {roleInfo?.display_name || user.role}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            {user.is_suspended ? (
                              <span className="text-danger font-medium text-xs">Ditangguhkan</span>
                            ) : (
                              <span className="text-success text-xs">Aktif</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={cn(
                                "font-medium",
                                user.warning_count > 0 ? "text-warning" : "text-muted-foreground"
                              )}
                            >
                              {user.warning_count}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              onClick={() => setSelectedUser(user)}
                              className="p-1.5 rounded-lg hover:bg-muted transition"
                            >
                              <MoreVertical size={16} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {tab === "appeals" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Permohonan Banding</h2>
              {mockAppeals.map((appeal) => (
                <div
                  key={appeal.id}
                  className="bg-card border border-border rounded-2xl p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold">{appeal.user}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Tipe: {appeal.type} • {appeal.created_at}
                      </p>
                      <p className="mt-3 text-sm">{appeal.reason}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button className="px-3 py-1.5 rounded-lg bg-success/15 text-success text-sm font-medium hover:bg-success/25 transition">
                        Setujui
                      </button>
                      <button className="px-3 py-1.5 rounded-lg bg-danger/15 text-danger text-sm font-medium hover:bg-danger/25 transition">
                        Tolak
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "stats" && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Akun", value: "1,248", icon: Users },
                { label: "Terverifikasi", value: "86", icon: CheckCircle },
                { label: "Ditangguhkan", value: "12", icon: Ban },
                { label: "Banding Pending", value: "3", icon: Scale },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="bg-card border border-border rounded-2xl p-4"
                  >
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <Icon size={16} />
                      <span className="text-sm">{stat.label}</span>
                    </div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Action Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-card border border-border rounded-2xl w-full max-w-md p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">{selectedUser.display_name}</h3>
              <button
                onClick={() => setSelectedUser(null)}
                className="p-1 rounded-full hover:bg-muted"
              >
                <XCircle size={20} />
              </button>
            </div>

            <div className="space-y-2">
              <ActionBtn icon={CheckCircle} label="Beri / Cabut Verifikasi" color="text-blue-500" />
              <ActionBtn icon={Shield} label="Ubah Role" color="text-purple-500" />
              <ActionBtn icon={AlertTriangle} label="Kirim Peringatan (Fullscreen)" color="text-warning" />
              <ActionBtn icon={Ban} label="Tangguhkan / Ban Akun" color="text-danger" />
              <ActionBtn icon={MessageSquare} label="Lihat Riwayat Chat" color="text-muted-foreground" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ActionBtn({
  icon: Icon,
  label,
  color,
}: {
  icon: any;
  label: string;
  color: string;
}) {
  return (
    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted transition text-left">
      <Icon size={18} className={color} />
      <span className="font-medium text-sm">{label}</span>
    </button>
  );
}
