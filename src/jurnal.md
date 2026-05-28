# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [Nama Lengkap Kamu]
**Kelas:** [Kelas Kamu]
**Nama Proyek:** Aplikasi Card Profil Siswa
**Link Vercel:** [Tautan Live Vercel]

---

## ■■ 1. Definisi Stack & Arsitektur

### Perencanaan Tingkat Tinggi (High-Level Planning)

* **Lingkungan Pengembangan:** ReactJS dengan Vite
* **Routing:** Tidak digunakan karena project hanya memiliki satu halaman utama.
* **Styling:** CSS Murni
* **Manajemen State:** Array of Objects dan Props
* **AI Code Editor / LLM Assistant:** ChatGPT

### Alasan Pemisahan Komponen

Saya memisahkan project menjadi beberapa bagian agar struktur kode lebih rapi dan mudah dikelola.

Struktur folder:

```txt
src/
 ├── components/
 │    └── ProfileCard.jsx
 ├── data/
 │    └── students.js
 ├── App.jsx
 └── style.css
```

Alasannya:

* `ProfileCard.jsx` digunakan untuk menampilkan card siswa agar kode tidak ditulis berulang.
* `students.js` digunakan untuk menyimpan data siswa supaya data terpisah dari tampilan.
* `App.jsx` berfungsi mengatur rendering data menggunakan `.map()`.
* `style.css` dipisahkan agar styling lebih mudah diedit.

---

## ■■ 2. Strategi Prompting

### Prompt 1 (Fokus pada Logika / Data)

> "Buatkan mini project ReactJS menggunakan Array of Objects dengan tema profil siswa. Gunakan `.map()`, props, dan pisahkan file menjadi App.jsx, ProfileCard.jsx, students.js, dan style.css."

### Prompt 2 (Fokus pada UI / Styling)

> "Buatkan tampilan card profil siswa yang modern menggunakan CSS murni dengan hover effect, shadow, responsive layout, dan desain clean."

### Hasil Evaluasi Prompt

AI cukup cepat menghasilkan kode yang sesuai kebutuhan. Namun, saya beberapa kali memperjelas prompt agar hasilnya lebih spesifik, seperti meminta struktur file dipisahkan dan menambahkan detail desain UI. Saya menyadari bahwa kualitas hasil AI sangat dipengaruhi oleh kejelasan prompt yang diberikan.

---

## ■ 3. Log Problem Solving

### Deskripsi Error / Bug

Pada project ini tidak ditemukan bug atau error yang signifikan saat proses pembuatan.

### Langkah Investigasi

Walaupun tidak ada error, saya tetap melakukan pengecekan struktur kode, import file, dan memastikan `.map()` berjalan dengan benar untuk menampilkan seluruh data siswa.

### Kolaborasi dengan AI

Saya menggunakan AI untuk memastikan implementasi sudah sesuai konsep React, seperti penggunaan props, component reuse, dan struktur Array of Objects.

Contoh instruksi:

> "Pastikan project ini sudah menggunakan React component, props, dan Array of Objects dengan struktur yang benar."

### Solusi Akhir

Tidak diperlukan perbaikan besar. Fokus utama lebih kepada penyempurnaan struktur kode dan tampilan UI agar lebih rapi, konsisten, dan mudah dipahami.

---

## ■ 4. Refleksi Pribadi

Setelah mengerjakan project ini dengan metode Vibecoding, saya memahami bahwa AI dapat membantu mempercepat pembuatan project, terutama dalam menghasilkan struktur kode dan desain awal.

Namun, manusia tetap memiliki peran penting dalam menentukan kebutuhan project, menyusun prompt yang jelas, serta mengevaluasi apakah hasil yang diberikan AI sudah sesuai tujuan.

Saya juga belajar bahwa kemampuan membuat prompt yang detail sama pentingnya dengan kemampuan coding itu sendiri, karena hasil akhir sangat dipengaruhi oleh cara kita berkomunikasi dengan AI.
