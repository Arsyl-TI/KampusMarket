# KampusMarket 🛍️

KampusMarket adalah aplikasi mobile (React Native & Expo) yang dirancang khusus untuk mahasiswa guna mencari, membeli, dan menjual barang bekas (seperti buku, elektronik, perlengkapan kuliah) di lingkungan kampus secara mudah, murah, dan aman.

## 🚀 Fitur Utama

Aplikasi ini dilengkapi dengan berbagai fitur modern dan pengalaman pengguna (UI/UX) yang premium:

1. **Onboarding Screen** 🚀
   - Layar pengenalan interaktif (3-slide) saat pertama kali aplikasi dibuka untuk memperkenalkan fungsi utama KampusMarket.
2. **Dynamic Dark & Light Mode** 🌗
   - Dukungan tema gelap/terang secara penuh di seluruh layar (dari halaman Login, Katalog, Detail, hingga profil) menggunakan `useThemeStore` (Zustand).
3. **Katalog & Pencarian Cerdas** 🔍
   - Pencarian barang dengan teknik *debounce* untuk menghemat bandwidth.
   - Filter berdasarkan Kategori produk.
   - Pencarian akan otomatis mereset filter Kategori secara visual ke "Semua Kategori" untuk menghindari kebingungan.
4. **Penyortiran Produk (Sorting)** ↕️
   - Sortir produk berdasarkan **Termurah**, **Termahal**, dan **Rating Tertinggi** langsung di bawah daftar kategori.
5. **Detail Produk Premium** 📄
   - Carousel gambar produk dilengkapi dengan *Dot Indicator* pintar.
   - Fitur Favorit (Wishlist) langsung dari halaman detail.
   - Tombol Share 🔗 bawaan sistem untuk membagikan tautan produk.
6. **Keranjang Belanja Interaktif** 🛒
   - Ikon keranjang pada Tab Bar dilengkapi dengan *Badge* jumlah item yang sinkron secara real-time.
   - **Swipe-to-Delete**: Geser item ke kiri untuk menghapus barang dari keranjang secara intuitif (pure JavaScript, tanpa library native yang tidak stabil).
7. **Penyimpanan Permanen (Data Persistence)** 💾
   - Keranjang belanja (`Cart`) dan barang favorit (`Wishlist`) akan tetap tersimpan meskipun aplikasi ditutup atau ponsel di-restart. Data disimpan menggunakan `expo-secure-store` yang aman.
8. **Riwayat Transaksi (Order History)** 📄
   - Setelah sukses melakukan pembayaran (checkout), pesanan akan otomatis tercatat dan disimpan di halaman **Riwayat Pesanan** yang dapat diakses melalui tab Profil.
9. **Penanganan Error Terpadu (Error Boundary)** 🛡️
   - Mencegah aplikasi tertutup paksa (*force close*) jika terjadi kegagalan sistem. Pengguna akan melihat layar *error recovery* yang ramah untuk memuat ulang halaman.

---

## 🛠️ Tech Stack

- **Framework**: React Native dengan Expo (SDK 56)
- **Bahasa**: TypeScript
- **State Management**: Zustand
- **Data Fetching**: TanStack React Query (v5)
- **Navigasi**: React Navigation (Native Stack & Bottom Tabs)
- **Form Validation**: React Hook Form & Zod
- **Ikon**: Expo Vector Icons (Ionicons)

---

## 💻 Cara Menjalankan Aplikasi di Lokal

Ikuti langkah-langkah berikut untuk menjalankan proyek di perangkat Anda:

### Prerequisites
Pastikan Anda sudah menginstal **Node.js** dan **Git** di komputer Anda.

### 1. Clone Repository
```bash
git clone https://github.com/Arsyl-TI/KampusMarket.git
cd KampusMarket
```

### 2. Instalasi Dependensi
Instal semua pustaka yang dibutuhkan menggunakan npm:
```bash
npm install
```

### 3. Jalankan Aplikasi
Jalankan bundler Expo:
```bash
npm run start
# atau
npx expo start
```

### 4. Menjalankan di Perangkat
- **Android**: Tekan `a` pada terminal untuk membuka emulator Android, atau scan QR Code menggunakan aplikasi **Expo Go** di HP Android Anda.
- **iOS**: Tekan `i` pada terminal untuk simulator iOS, atau gunakan kamera HP untuk scan QR Code di aplikasi **Expo Go** pada iPhone.
- **Web**: Tekan `w` jika ingin melihat versi web.
- **Pembersihan Cache**: Jika Anda mengalami kendala setelah perubahan besar, jalankan dengan `npx expo start -c` untuk membersihkan cache.

---

## 📝 Lisensi
Proyek ini dilindungi di bawah Lisensi MIT. Lihat file [LICENSE](LICENSE) untuk detail lebih lanjut.
