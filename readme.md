# 📐 VW Calculator

> **Responsive Viewport Width Calculator** — Temukan nilai `clamp()` yang sempurna untuk desain responsif Anda.

---

## 📋 Tentang Proyek

**VW Calculator** adalah alat sederhana berbasis web yang membantu developer menentukan nilai **Viewport Width (vw)** dan menghasilkan kode CSS `clamp()` secara otomatis. Dengan memasukkan 2 titik data (lebar layar dan ukuran padding/element), Anda bisa mendapatkan formula responsif yang **smooth** di semua ukuran layar.

---

## 🚀 Fitur Utama

| Fitur | Keterangan |
| :--- | :--- |
| ✅ **Input Multi-Satuan** | Mendukung `px`, `rem`, dan `em` |
| ✅ **Output CSS Siap Pakai** | Menghasilkan `clamp()` dengan format `calc()` |
| ✅ **Preview Real-time** | Lihat hasil di 12 ukuran layar berbeda |
| ✅ **Visual Bar Chart** | Grafik batang untuk melihat proporsi nilai |
| ✅ **Copy to Clipboard** | Salin hasil CSS dengan satu klik |
| ✅ **Dark Theme** | Nyaman digunakan dalam kondisi minim cahaya |
| ✅ **Mobile Responsive** | Tampilan optimal di semua perangkat |

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Keterangan |
| :--- | :--- |
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white) | Struktur dan markup |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white) | Styling dan animasi |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) | Logika perhitungan dan interaktivitas |

**Tanpa library, framework, atau dependency apapun!** — 100% Native.

---

## 📸 Tampilan Aplikasi

```
┌─────────────────────────────────────────────────┐
│  📐 VW Calculator                              │
│  Input dalam rem / em / px, output tetap rem   │
│                                                 │
│  Satuan Input: [rem ▼]                         │
│                                                 │
│  TITIK 1 (MINIMUM)   TITIK 2 (MAXIMUM)        │
│  lebar layar          lebar layar              │
│  [321] px             [480] px                │
│  padding              padding                  │
│  [2.25] rem           [3.5] rem               │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │  HASIL CSS REKOMENDASI:                 │   │
│  │  clamp(2.25rem, calc(-0.274rem +       │   │
│  │  12.579vw), 3.5rem)                    │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  [📋 Copy Clamp]                               │
│                                                 │
│  MIN          IDEAL          MAX               │
│  2.25 rem     12.579 vw     3.5 rem           │
│                                                 │
│  📊 Preview di Berbagai Ukuran Layar          │
│  ████████████ 320px → 36.8px (2.25rem) MIN   │
│  █████████████ 375px → 42.8px (2.67rem)      │
│  ██████████████ 480px → 56.8px (3.50rem) MAX │
└─────────────────────────────────────────────────┘
```

---

## 🔧 Cara Penggunaan

### 1. **Masukkan Data Dua Titik**

| Field | Keterangan |
| :--- | :--- |
| **Titik 1 (Minimum)** | Lebar layar terkecil (misal: 321px) dan ukuran elemen di layar tersebut |
| **Titik 2 (Maximum)** | Lebar layar terbesar (misal: 480px) dan ukuran elemen di layar tersebut |

### 2. **Pilih Satuan Input**
- `px` — Piksel
- `rem` — Root EM (1rem = 16px)
- `em` — EM (1em = 16px)

### 3. **Baca Hasil CSS**
Formula `clamp()` siap pakai akan muncul secara otomatis.

### 4. **Copy & Gunakan**
Klik tombol **"Copy Clamp"** untuk menyalin kode CSS ke clipboard.

---

## 📊 Preview Ukuran Layar

Aplikasi menampilkan preview nilai di 12 ukuran layar berbeda:

| Ukuran | Kategori |
| :--- | :--- |
| 320px | Mobile S |
| 375px | Mobile M (iPhone) |
| 401px | Mobile L |
| 414px | Mobile XL |
| 430px | Mobile+ |
| 450px | Tablet S |
| 480px | Tablet M |
| 600px | Tablet L |
| 768px | Tablet XL (iPad) |
| 1024px | Desktop S |
| 1280px | Desktop M |
| 1440px | Desktop L |

---

## 📝 Contoh Output

```css
/* Hasil kalkulasi untuk padding button */
.btn-hero {
  padding: clamp(2.25rem, calc(-0.274rem + 12.579vw), 3.5rem);
}
```

### Verifikasi:

| Ukuran Layar | Hasil Padding | Status |
| :--- | :--- | :--- |
| 321px | 2.25rem (36px) | ✅ MIN |
| 450px | 3.26rem (52.2px) | ✅ Smooth |
| 480px | 3.5rem (56px) | ✅ MAX |

---

## 🎯 Manfaat

| Manfaat | Keterangan |
| :--- | :--- |
| **No Media Query** | Kurangi penggunaan media query yang banyak |
| **Smooth Transition** | Perubahan ukuran elemen terasa halus |
| **Satu Kode untuk Semua** | Satu formula `clamp()` berlaku untuk semua layar |
| **Mudah Digunakan** | Cukup 2 titik data, otomatis terhitung |

---

## 📁 Struktur Proyek

```
vw-calculator/
├── index.html          # Struktur HTML
├── styles.css          # Gaya dan tema
└── script.js           # Logika perhitungan
```

---

## 🔌 Instalasi & Penggunaan

```bash
# 1. Clone repository
git clone https://github.com/adex-dev/vw-calculator.git

# 2. Buka folder
cd vw-calculator

# 3. Buka di browser
# Cukup double-click index.html atau buka dengan Live Server
# demo
    https://adex-dev.github.io/vw-calculator
```

**Atau langsung gunakan secara online:**  
[Buka VW Calculator](#) *(link menyusul)*

---

## 📄 Lisensi

**Copyright © 2026 - akmad nudin**

Proyek ini bersifat **open-source** dan dapat:

- ✅ Digunakan untuk keperluan pribadi maupun komersial
- ✅ Dimodifikasi dan dikembangkan lebih lanjut
- ✅ Disebarluaskan kepada siapa pun

**Namun dengan ketentuan:**

> ⚠️ **WAJIB mencantumkan sumber asli** (akmad nudin) dan menyertakan tautan ke repositori ini jika Anda menggunakan, memodifikasi, atau mendistribusikan ulang kode ini.

---

## 👨‍💻 Author

| | |
| :--- | :--- |
| **Nama** | akmad nudin |
| **Peran** | Developer & Designer |
| **Tujuan** | Membantu developer membuat desain responsif dengan lebih mudah |

---

## ⭐ Dukung Proyek Ini

Jika proyek ini bermanfaat untuk Anda:

- ⭐ Beri **star** di repository GitHub
- 🔄 **Bagikan** ke teman-teman developer
- 💬 **Feedback** atau saran sangat kami nantikan

---

## 📬 Kontak

| Platform | Link |
| :--- | :--- |
| GitHub | [github.com/akmadnudin](https://github.com/adex-dev) |
| Email | akmadnudin.inc@gmail.com |

---

**Dibuat dengan ❤️ menggunakan JavaScript Native, CSS Native, dan HTML**

> *"Responsive design doesn't have to be complicated — let VW Calculator do the math for you!"*