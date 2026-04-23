# Node.js File Write Demo

## Deskripsi

Proyek ini merupakan demonstrasi sederhana penggunaan Node.js untuk membuat dan menulis file menggunakan modul bawaan `fs` (File System).

Program akan membuat file `message.txt` dan mengisi kontennya secara otomatis.

---

## Tujuan

* Memahami dasar penggunaan Node.js
* Menggunakan modul `fs` untuk manipulasi file
* Menjalankan skrip JavaScript melalui terminal

---

## Struktur Proyek

```
node-demo/
│
├── demo.js
├── message.txt (akan dibuat otomatis)
└── README.md
```

---

## Instalasi dan Persiapan

### 1. Pastikan Node.js sudah terinstal

Cek dengan perintah:

```
node -v
```

---

### 2. Clone repository

```
git clone <URL_REPOSITORY>
cd node-demo
```

---

## Cara Menjalankan Program

Jalankan perintah berikut di terminal:

```
node demo.js
```

---

## Hasil Output

Setelah dijalankan:

* File `message.txt` akan otomatis dibuat
* Isi file sesuai dengan variabel `content` pada `demo.js`

---

## Contoh Output di Terminal

```
File message.txt berhasil dibuat.
```

---

## Teknologi yang Digunakan

* Node.js
* Modul `fs` (File System)

---

## Pengembangan Lanjutan

Beberapa eksperimen yang dapat dilakukan:

* Mengubah isi teks pada file
* Menggunakan `fs.appendFile` untuk menambahkan data
* Membaca file dengan `fs.readFile`
* Menggunakan versi synchronous (`writeFileSync`)

---

## Author

Nama: [Isi Nama Kamu]

---

## Lisensi

Proyek ini dibuat untuk keperluan pembelajaran.
