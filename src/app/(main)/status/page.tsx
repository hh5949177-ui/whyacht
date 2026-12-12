"use client";

import { Plus, MoreVertical } from "lucide-react";

export default function StatusPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Status</h1>
          <button className="p-2 rounded-full hover:bg-muted transition">
            <MoreVertical size={22} />
          </button>
        </div>
      </header>

      <div className="p-4">
        {/* My Status */}
        <div className="flex items-center gap-3 mb-6">
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
              <span className="text-xl">+</span>
            </div>
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-primary rounded-full flex items-center justify-center border-2 border-background">
              <Plus size={12} className="text-primary-foreground" />
            </div>
          </div>
          <div>
            <h3 className="font-semibold">Status saya</h3>
            <p className="text-sm text-muted-foreground">Ketuk untuk menambahkan status</p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground font-medium mb-3">Pembaruan terbaru</p>

        <div className="text-center py-12 text-muted-foreground">
          <p>Belum ada status terbaru</p>
          <p className="text-sm mt-1">Status teman akan muncul di sini</p>
        </div>
      </div>
    </div>
  );
}
