# Kediri Digital Heritage (versi Vercel)

Next.js 15 (App Router) + Postgres (Neon) + Vercel Blob. Tampilan, fitur, dan animasi sama dengan versi XAMPP.

## Apa yang berubah dari versi XAMPP
| Hal | XAMPP | Vercel |
|---|---|---|
| Bahasa | PHP | JavaScript (Next.js) |
| Database | MySQL (phpMyAdmin) | Postgres Neon (gratis, dari Vercel Storage) |
| Foto unggahan | folder `uploads/` | Vercel Blob (folder tidak permanen di Vercel) |
| Foto bawaan | `uploads/` | `public/img/` (ikut ter-deploy) |
| Login | session PHP | cookie JWT (`AUTH_SECRET`) + bcrypt |

## Deploy (sekitar 10 menit)
1. **Unggah ke GitHub**: buat repository baru, upload isi folder ini (jangan upload `node_modules`; `.gitignore` sudah mengatur).
2. **Vercel**: https://vercel.com/new > Import repository tadi > Deploy (boleh gagal/tampil error database dulu, itu normal).
3. Di proyek Vercel buka tab **Storage**:
   - **Create Database** > pilih **Neon (Postgres)** > hubungkan ke proyek. `DATABASE_URL` terisi otomatis.
   - **Create Database** > pilih **Blob** > hubungkan ke proyek. `BLOB_READ_WRITE_TOKEN` terisi otomatis.
4. **Settings > Environment Variables**, tambahkan:
   - `AUTH_SECRET` = teks acak minimal 32 karakter. Contoh membuatnya: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`
   - `SETUP_KEY` = kata sandi sekali pakai pilihan Anda (mis. `setup-kediri-xxxx`)
5. **Deployments > Redeploy** agar variabel terbaca.
6. Buka `https://NAMA-ANDA.vercel.app/api/setup?key=ISI_SETUP_KEY`. Halaman akan menampilkan "SETUP SELESAI" dan akun percobaan.
7. **Hapus `SETUP_KEY`** dari Environment Variables lalu Redeploy (menutup halaman setup).

## Akun percobaan (dibuat oleh langkah 6)
| Peran | Username | Password |
|---|---|---|
| Admin | `admin` | `Admin@Kediri2026` |
| User | `pengunjung` | `User@Kediri2026` |

Untuk penggunaan sebenarnya, ganti password admin di halaman **Ganti password** (menu admin), atau isi `ADMIN_PASSWORD` dan `DEMO_PASSWORD` sebelum menjalankan setup.

Setup aman dijalankan ulang (tidak menimpa data). Untuk mengulang dari nol (menghapus SEMUA data): tambahkan `&reset=1`.

## Pengembangan lokal (opsional)
```
npm install
cp .env.example .env.local     # isi DATABASE_URL, AUTH_SECRET, SETUP_KEY, BLOB_READ_WRITE_TOKEN
npm run dev                    # buka http://localhost:3000/api/setup?key=...
```

## Struktur
- `app/(site)/` halaman publik, `app/admin/` panel admin, `app/api/` unduh data, ganti bahasa, setup
- `lib/` database, autentikasi, aksi server, data awal (`seed.js`), definisi form admin (`entities.js`)
- `components/` header, hero, peta Leaflet, linimasa, galeri, form
- `public/img/` foto hero dan foto destinasi

## Catatan
- Foto yang diunggah dari admin otomatis dikecilkan di browser (maks. 1600 px) karena batas upload Vercel 4,5 MB.
- Data awal situs/koordinat perlu diverifikasi dengan sumber resmi sebelum dipublikasikan.
- Candi Gurah belum memiliki foto; unggah dari Admin > Situs > Ubah.
