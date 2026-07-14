# NutriFlow 🌿

[![Expo](https://img.shields.io/badge/Expo-000000?style=flat&logo=expo&logoColor=white)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React_Native-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**NutriFlow** adalah aplikasi pencatat kalori dan nutrisi harian yang berfokus pada privasi pengguna (*offline-first*). Aplikasi ini dibangun menggunakan **React Native** dan **Expo SDK 55**, menawarkan antarmuka modern yang dinamis serta performa yang cepat karena seluruh data disimpan langsung secara lokal di memori HP Anda.

## 📥 Download & Instalasi Cepat
Anda dapat langsung mengunduh dan menginstal berkas APK aplikasi NutriFlow di perangkat Android Anda:
👉 **[Unduh APK Android (via Expo EAS Build)](https://expo.dev/accounts/achmadsyahrians-team/projects/nutriflow/builds/3b21b6a1-edd8-4e25-b32f-5eaad74f0ce4)**

---

## 📸 Pratinjau Aplikasi (Previews)

*Catatan: Buat folder bernama `previews` di root repositori Anda dan letakkan screenshot aplikasi dengan nama berkas di bawah ini.*

| Home Screen (Light) | All Meals List | Settings (Midnight Blue) | Custom Stepper Modal |
| :---: | :---: | :---: | :---: |
| ![Home Screen](./previews/home_light.png) | ![All Meals](./previews/all_meals.png) | ![Settings](./previews/settings_dark.png) | ![Time Picker Modal](./previews/time_picker.png) |

---

## ✨ Fitur Utama

- **Dasbor Kalori & Makro Nutrisi (MacroGrid)**: Grafik lingkaran persentase dan bar progres instan untuk memantau asupan Kalori harian beserta rasio Protein, Karbohidrat, dan Lemak.
- **Navigasi Tanggal Riwayat (Date-based Selector)**: Penjelajah riwayat harian interaktif (`< Hari ini >`) untuk melihat kembali apa saja yang Anda makan di hari-hari sebelumnya secara *timezone-safe*.
- **Grafik Mingguan Kustom (Weekly Calorie Chart)**: Visualisasi tren asupan kalori 7 hari terakhir yang dibuat kustom dengan visual penanda target harian 2000 kcal.
- **Sistem Tema Dinamis Global (Theme Engine)**: Kustomisasi tema warna antarmuka aplikasi. Pilih antara tema segar **Veggie Green**, tema gelap **Midnight Blue**, atau tema hangat **Sunset Orange**. Pilihan tema akan tersimpan otomatis.
- **Custom Global Alert Modal**: Sistem dialog konfirmasi kustom yang seragam, konsisten, dan berestetika premium di seluruh sistem operasi iOS maupun Android.
- **Jadwal Pengingat Fleksibel (Meal Reminders)**: Pengingat notifikasi push lokal harian yang dapat diatur jam dan menitnya secara interaktif menggunakan stepper modal kustom.

---

## 🛠️ Stack Teknologi

- **Core**: React Native, React 19, TypeScript
- **Framework & Routing**: Expo SDK 55, Expo Router (File-based routing)
- **Local Persistence**: AsyncStorage (Penyimpanan data log makanan dan konfigurasi tema/pengingat secara lokal)
- **Push Notifications**: Expo Notifications (Menjadwalkan push alarm lokal harian di sistem OS)
- **Haptic Feedback**: Expo Haptics (Memberikan getaran halus saat menekan tombol atau mengubah tema)
- **Design System**: Vanilla React Native Stylesheets dinamis didukung oleh Context Provider

---

## 📁 Struktur Folder Proyek

```text
nutriflow/
├── src/
│   ├── app/                # Halaman navigasi utama & tab screens (Expo Router)
│   │   ├── (tabs)/
│   │   │   ├── index.tsx   # Dashboard / Home Screen
│   │   │   ├── add-meal.tsx# Form Pencatat Makanan
│   │   │   ├── meals.tsx   # Riwayat Semua Makanan
│   │   │   └── settings.tsx# Pengaturan Tema & Pengingat
│   │   └── _layout.tsx     # Konfigurasi Providers (Theme & Alert)
│   ├── components/         # Komponen UI independen (WeeklyChart, TimePickerModal, dll)
│   ├── context/            # Global state context (ThemeContext, AlertContext)
│   ├── hooks/              # Custom hooks untuk memisahkan logika UI (useSettings, useAddMeal)
│   ├── storage/            # Modul helper interaksi data lokal di AsyncStorage
│   └── utils/              # Fungsi helper push notification lokal
├── package.json
└── eas.json                # Konfigurasi build sistem APK/AAB di Expo Cloud
```

---

## 🚀 Memulai Pengembangan Lokal

Ikuti langkah berikut untuk menjalankan project ini di komputer Anda:

### 1. Klon Repositori
```bash
git clone https://github.com/USERNAME-ANDA/nutriflow.git
cd nutriflow
```

### 2. Instal Dependensi
```bash
npm install
```

### 3. Jalankan Server Dev Expo
```bash
npx expo start
# atau
npm start
```
Scan QR Code yang muncul di terminal menggunakan aplikasi **Expo Go** di HP Android atau kamera iPhone Anda.

---

## 📦 Mengkompilasi Menjadi File APK (Android)

Proyek ini telah dikonfigurasi menggunakan **EAS Build** untuk memproduksi file mentah instalasi APK.

1. Pastikan Anda memiliki akun di [expo.dev](https://expo.dev) dan sudah login via CLI (`eas login`).
2. Jalankan perintah kompilasi preview:
   ```bash
   eas build --platform android --profile preview
   ```
3. Tunggu hingga proses antrean kompilasi cloud selesai. Unduh file `.apk` melalui QR Code atau tautan unduhan yang diberikan di akhir proses terminal.

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah Lisensi MIT. Lihat file [LICENSE](LICENSE) untuk informasi lebih lanjut.
