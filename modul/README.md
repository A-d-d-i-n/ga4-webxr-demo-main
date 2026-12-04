# Modul Pembelajaran

Setiap modul (mata pelajaran) adalah satu file data di `modul/data/`. Penampilnya
(`modul-belajar.js`) membaca semua modul yang terdaftar lalu menampilkannya di:

- **Modal 2D**: tombol "📚 Modul MTK" di HUD (laptop/HP)
- **Papan 3D VR**: papan di sebelah kanan pemain (bisa diklik dengan laser controller)

Kedua tampilan memakai state yang sama. Skor terbaik setiap bab disimpan di `localStorage`.

## Alur setiap bab

1. **Materi**: penjelasan per bagian, contoh, tips, dan tombol "Dengarkan" (TTS)
2. **Latihan Soal**: pilihan ganda satu per satu, ada petunjuk, cek jawaban, dan pembahasan
3. **Review**: skor, rangkuman materi, dan pembahasan semua soal (benar/salah)

## Menambah modul baru

1. Buat file `modul/data/<id>.js` dengan format di bawah.
2. Tambahkan `<script src="modul/data/<id>.js"></script>` di `index.html`, **sebelum**
   `modul/modul-belajar.js`.

Jika ada lebih dari satu modul, layar "Pilih Mata Pelajaran" muncul otomatis.

```js
window.MODUL_PEMBELAJARAN = window.MODUL_PEMBELAJARAN || [];
window.MODUL_PEMBELAJARAN.push({
  id: 'mtk',                 // unik, dipakai sebagai kunci progres
  nama: 'Matematika',
  singkatan: 'MTK',
  jenjang: 'SD Kelas 1-4',
  bab: [
    {
      id: 'penjumlahan',     // unik di dalam modul
      judul: 'Penjumlahan',
      ringkas: 'Satu kalimat deskripsi bab.',
      materi: [
        {
          judul: 'Apa itu penjumlahan?',
          isi: 'Paragraf penjelasan.',
          visual: '🍎🍎 + 🍎 = 🍎🍎🍎',   // opsional, hanya tampil di 2D
          contoh: ['3 + 2 = 5'],          // opsional
          tips: 'Tips singkat.'           // opsional
        }
      ],
      soal: [
        {
          tanya: '6 + 3 = ...',
          opsi: ['8', '9', '10', '63'],   // maksimal 4 opsi
          jawaban: 1,                     // index opsi yang benar (mulai dari 0)
          petunjuk: 'Opsional.',
          pembahasan: 'Penjelasan jawaban benar.'
        }
      ],
      rangkuman: ['Poin penting 1', 'Poin penting 2']
    }
  ]
});
```

## Batasan teks di papan VR

Font bawaan A-Frame hanya berisi karakter ASCII. Penampil otomatis mengubah `×` menjadi `x`
dan membuang emoji, tetapi usahakan:

- Satu bagian materi (isi + contoh + tips) tidak lebih dari sekitar 500 karakter agar muat di papan.
- Pembahasan soal tidak lebih dari sekitar 200 karakter.
- Pakai `:` untuk pembagian dan `-` untuk pengurangan.
