# Project Setup: Express.js Backend with Bun

Proyek ini adalah inisialisasi backend menggunakan **Node.js**, **Bun**, dan **Express.js**.

## Prasyarat

- [Bun](https://bun.sh/) terinstal di sistem Anda.

## Instalasi

1.  Clone repositori ini.
2.  Instal dependensi:
    ```bash
    bun install
    ```
3.  Salin file `.env.example` menjadi `.env` dan sesuaikan nilainya:
    ```bash
    cp .env.example .env
    ```

## Menjalankan Aplikasi

### Mode Pengembangan (Development)
Menjalankan server dengan fitur *watch mode* (restart otomatis saat ada perubahan file):
```bash
bun run dev
```

### Mode Produksi
Menjalankan server secara normal:
```bash
bun run start
```

## Teknologi yang Digunakan

- **Runtime:** Bun
- **Framework:** Express.js
- **ORM:** Sequelize (MySQL)
- **Keamanan:** bcryptjs, jsonwebtoken
- **Konfigurasi:** dotenv

## Struktur Folder Dasar

- `index.js`: Entry point aplikasi.
- `config/`: Konfigurasi database dan lainnya.
- `.env`: Variabel lingkungan.
