# ChatVerse - Email OTP 6 Digit

## Supabase wajib dikonfigurasi untuk OTP

Aplikasi memakai `signInWithOtp()` dan `verifyOtp({ type: "email" })`. Agar email menampilkan kode 6 digit (bukan tombol/link localhost), ubah template email Supabase:

1. Supabase Dashboard → Authentication → Email Templates.
2. Pada **Confirm signup**, isi tautan/konten email dengan token OTP, misalnya:

```html
<h2>Verifikasi ChatVerse</h2>
<p>Masukkan kode 6 digit berikut di aplikasi ChatVerse:</p>
<h1>{{ .Token }}</h1>
<p>Kode ini hanya berlaku sesuai masa berlaku OTP yang diatur di Supabase.</p>
```

3. Pada template **Magic Link** (untuk login), gunakan `{{ .Token }}` juga, bukan `{{ .ConfirmationURL }}`. Contoh:

```html
<h2>Kode masuk ChatVerse</h2>
<p>Masukkan kode 6 digit berikut di aplikasi:</p>
<h1>{{ .Token }}</h1>
```

4. Authentication → URL Configuration: atur **Site URL** ke domain Vercel ChatVerse yang sebenarnya. Hapus URL localhost dari Redirect URLs jika tidak dipakai untuk development. Alur OTP email tidak membutuhkan link callback.
5. Untuk menghindari batas email bawaan Supabase, konfigurasi Custom SMTP di Authentication → SMTP Settings menggunakan penyedia email yang kamu miliki dan sudah verifikasi domainnya. Kode aplikasi tidak dapat menghapus batas rate limit provider.
6. Deploy ulang setelah mengatur Environment Variables Vercel: `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Perubahan di aplikasi
- Login dan daftar memakai input OTP numerik 6 digit.
- Tombol verifikasi aktif setelah 6 digit dimasukkan.
- Ada jeda 60 detik sebelum tombol kirim ulang aktif. Ini perlindungan sisi UI; batas server Supabase/SMTP tetap berlaku.
- Pesan rate limit dibuat lebih mudah dipahami.

Jalankan `npm install` lalu `npm run build` untuk memeriksa project.
