# 🛒 Products API — NestJS

API RESTful untuk mengelola data produk, dibangun menggunakan **NestJS** sebagai tugas praktikum mata kuliah Pemrograman Web.

## 📋 Daftar Endpoint

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `GET` | `/products` | Mendapatkan semua produk |
| `GET` | `/products/:id` | Mendapatkan produk berdasarkan ID |
| `POST` | `/products` | Menambah produk baru |
| `PUT` | `/products/:id` | Mengupdate produk berdasarkan ID |
| `DELETE` | `/products/:id` | Menghapus produk berdasarkan ID |
| `GET` | `/products/category/:category` | Filter produk berdasarkan kategori |
| `GET` | `/products/available` | Filter produk yang stok > 0 dan tersedia |

## 📦 Struktur Data Produk

```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  isAvailable: boolean;
  createdAt: Date;
}
```

## 🚀 Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan server (development mode with hot-reload)
npm run start:dev

# Build untuk production
npm run build

# Jalankan production build
npm run start:prod
```

Server akan berjalan di **http://localhost:3000**

## 📁 Struktur Folder

```
prak_7/
├── src/
│   ├── products/
│   │   ├── interfaces/
│   │   │   └── product.interface.ts    # Interface/tipe data Product
│   │   ├── products.controller.ts      # Controller (definisi endpoint)
│   │   ├── products.service.ts         # Service (logika bisnis + data dummy)
│   │   └── products.module.ts          # Module Products
│   ├── app.controller.ts               # Root controller
│   ├── app.controller.spec.ts          # Test root controller
│   ├── app.module.ts                   # Root module
│   ├── app.service.ts                  # Root service
│   └── main.ts                         # Entry point aplikasi
├── test/
│   ├── app.e2e-spec.ts                 # E2E test
│   └── jest-e2e.json                   # Jest E2E config
├── postman_collection.json             # Postman collection untuk testing
├── .gitignore
├── nest-cli.json                       # NestJS CLI config
├── package.json
├── tsconfig.json                       # TypeScript config
├── tsconfig.build.json                 # TypeScript build config
└── README.md
```

## 🧪 Testing dengan Postman

Import file [`postman_collection.json`](postman_collection.json) ke Postman, lalu:

1. **Collection Runner** — Klik kanan collection → **Run Collection** → semua endpoint dijalankan berurutan dengan skenario (tambah → update → hapus).
2. **Manual** — Buka request satu per satu di sidebar, klik **Send**.

Setiap request sudah dilengkapi **test script** untuk validasi otomatis.

## 🧑‍💻 Teknologi

- **Runtime:** Node.js
- **Framework:** NestJS
- **Bahasa:** TypeScript
- **Testing:** Postman
