# ChatVerse

WhatsApp-like messaging app  
**Next.js 15 + Supabase + Telegram Bot**

---

## Deploy ke Vercel (Paling Mudah)

### 1. Siapkan Supabase dulu
1. Buka [supabase.com/dashboard](https://supabase.com/dashboard)
2. Pilih project kamu
3. Buka **SQL Editor** → New query
4. Copy semua isi file `supabase/schema.sql` → Paste → Run
5. Buka **Authentication → Providers**
   - Aktifkan **Email**
   - Aktifkan **Google** (isi Client ID & Secret dari Google Cloud)

### 2. Deploy ke Vercel
1. Buat akun di [github.com](https://github.com) (kalau belum)
2. Buat repository baru (contoh nama: `chatverse`)
3. Upload **semua isi folder** `chatverse-app` ke repository tersebut
4. Buka [vercel.com](https://vercel.com) → Login pakai GitHub
5. Klik **Add New Project** → pilih repository `chatverse`
6. Di bagian **Environment Variables**, tambahkan 2 ini:

| Name | Value |
|------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://fflzpgfqtwprryqumojk.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZmbHpwZ2ZxdHdwcnJ5cXVtb2prIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY5OTkzNjQsImV4cCI6MjExMjU3NTM2NH0.r0Q_YoEbmFOhX_rlp5HKK8hsDE0xW0u--oUJZPWklhE` |

7. Klik **Deploy**
8. Tunggu selesai → kamu dapat link seperti:  
   `https://chatverse-xxxx.vercel.app`

### 3. Setelah Deploy
Di Supabase → **Authentication → URL Configuration**:
- Site URL: isi dengan domain produksi Vercel yang sebenarnya, misalnya `https://nama-project.vercel.app` (jangan `localhost`).
- Redirect URLs: tambahkan `https://nama-project.vercel.app/auth/callback`.
- Jika menggunakan domain preview Vercel, tambahkan juga domain preview yang dipakai.

Kode aplikasi mengirim `emailRedirectTo` ke `https://domain-aktif/auth/callback`, sehingga tautan verifikasi kembali ke aplikasi yang sedang dibuka.

### 4. Atasi email rate limit
Supabase built-in email sender hanya mengirim sekitar **2 email per jam untuk seluruh project**. Ini bukan batas yang bisa dihilangkan dari kode aplikasi. Untuk mengirim email ke pengguna lain dan menaikkan kuota:
1. Siapkan layanan SMTP (misalnya Resend, Brevo, atau penyedia SMTP lain) dan verifikasi domain pengirim.
2. Buka Supabase → **Project Settings / Authentication → SMTP Settings** (nama menu dapat berbeda).
3. Aktifkan Custom SMTP, lalu isi host, port, username, password, dan alamat pengirim dari penyedia SMTP.
4. Buka **Authentication → Rate Limits** dan atur batas email sesuai kapasitas penyedia.

Jangan masukkan password SMTP ke kode frontend, GitHub, atau variabel `NEXT_PUBLIC_*`. Simpan hanya di pengaturan SMTP Supabase.

### 5. Template email konfirmasi
Di Supabase → **Authentication → Email Templates → Confirm signup**, gunakan tautan `{{ .ConfirmationURL }}` agar Supabase meneruskan pengguna ke `emailRedirectTo`. Jangan hardcode `http://localhost:3000` atau `{{ .SiteURL }}` pada tautan konfirmasi.

Jika ingin pengguna mengetik OTP, template email perlu menampilkan `{{ .Token }}`. Tautan konfirmasi dan OTP adalah dua cara berbeda; pilih satu alur dan sesuaikan template dengan tampilan aplikasi.

---

## Fitur yang tersedia

- Bottom Dock: Chat · Status · Panggilan · Profil
- Login Google + Email OTP
- Room Chat + Long-press menu (reaksi, balas, hapus hanya untuk kita, dll)
- 35+ Tema (Liquid Glass, Material You, dll)
- Admin Panel (`/admin`)
- Telegram Bot (folder `bot/`)
- Warning Fullscreen
- Schema lengkap (roles, verifikasi, suspend, banding)

---

## Jalankan Lokal (Komputer)

```bash
npm install
npm run dev
```

Buka http://localhost:3000
