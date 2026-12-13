"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Mail, User, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"form" | "otp">("form");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const readableAuthError = (error: { message: string }) => {
    const text = error.message.toLowerCase();
    if (text.includes("rate limit") || text.includes("too many") || text.includes("email rate")) {
      return "Terlalu banyak permintaan email. Tunggu beberapa menit sebelum meminta kode baru.";
    }
    if (text.includes("already registered") || text.includes("already exists")) {
      return "Email ini sudah terdaftar. Silakan masuk melalui halaman login.";
    }
    if (text.includes("error sending") || text.includes("sending magic link") || text.includes("sending confirmation")) {
      console.error("[auth] Supabase gagal mengirim email:", error.message);
      return "Server gagal mengirim email kode. Tunggu beberapa menit lalu coba lagi, atau hubungi admin whyachat.";
    }
    return error.message;
  };
  const router = useRouter();
  const supabase = createClient();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const normalizedEmail = email.trim().toLowerCase();
    const { error } = await supabase.auth.signInWithOtp({
      email: normalizedEmail,
      options: {
        shouldCreateUser: true,
        data: {
          display_name: displayName,
        },
      },
    });

    if (error) {
      setMessage(readableAuthError(error));
    } else {
      setEmail(normalizedEmail);
      setStep("otp");
      setCooldown(60);
      setMessage("Kode OTP 6 digit telah dikirim. Cek inbox atau folder spam.");
    }
    setLoading(false);
  };

  const handleResendOtp = async () => {
    if (cooldown > 0 || loading) return;
    setLoading(true);
    setMessage("");
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: { shouldCreateUser: true, data: { display_name: displayName } },
    });
    if (error) {
      setMessage(readableAuthError(error));
      if (error.message.toLowerCase().includes("rate limit")) setCooldown(60);
    } else {
      setCooldown(60);
      setMessage("Kode OTP baru telah dikirim. Gunakan kode yang paling baru.");
    }
    setLoading(false);
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token: otp,
      type: "email",
    });

    if (error) {
      setMessage(readableAuthError(error));
      setLoading(false);
      return;
    }

    // Create profile after successful verification
    if (data.user) {
      await supabase.from("profiles").upsert({
        id: data.user.id,
        display_name: displayName || email.split("@")[0],
        username: email.split("@")[0].toLowerCase().replace(/[^a-z0-9]/g, ""),
      });
    }

    router.push("/chat");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="relative w-24 h-24 mb-4">
            <Image
              src="/icon.png"
              alt="whyachat"
              fill
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Buat Akun</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Bergabung dengan whyachat
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-xl wa-rise wa-glow-card">
          {step === "form" ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  Nama Tampilan
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Nama kamu"
                    required
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    required
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "Kirim Kode OTP"
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  Kode OTP
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="Masukkan 6 digit kode"
                  required
                  pattern="[0-9]{6}"
                  minLength={6}
                  maxLength={6}
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition text-center text-2xl tracking-widest"
                />
                <p className="text-xs text-muted-foreground mt-2">
                  Kode dikirim ke <span className="text-foreground">{email}</span>
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  "Verifikasi & Daftar"
                )}
              </button>

              <button
                type="button"
                onClick={handleResendOtp}
                disabled={loading || cooldown > 0}
                className="w-full text-sm text-primary disabled:text-muted-foreground"
              >
                {cooldown > 0 ? `Kirim ulang kode dalam ${cooldown} detik` : "Kirim ulang kode OTP"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setStep("form");
                  setOtp("");
                  setMessage("");
                }}
                className="w-full text-sm text-muted-foreground hover:text-foreground transition"
              >
                Kembali
              </button>
            </form>
          )}

          {message && (
            <p
              className={`mt-4 text-sm text-center ${
                message.includes("dikirim") ? "text-success" : "text-danger"
              }`}
            >
              {message}
            </p>
          )}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Sudah punya akun?{" "}
          <Link href="/login" className="text-primary font-medium hover:underline">
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
