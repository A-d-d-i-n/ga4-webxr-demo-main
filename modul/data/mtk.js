/*
 * Modul: Matematika (MTK) - SD kelas bawah
 * Format data dijelaskan di modul/README.md.
 * Catatan teks VR: simbol "×" otomatis ditampilkan sebagai "x" di papan 3D,
 * emoji di field `visual` hanya tampil di layar 2D.
 */
window.MODUL_PEMBELAJARAN = window.MODUL_PEMBELAJARAN || [];
window.MODUL_PEMBELAJARAN.push({
  id: 'mtk',
  nama: 'Matematika',
  singkatan: 'MTK',
  jenjang: 'SD Kelas 1-4',
  bab: [
    // ------------------------------------------------------------------
    {
      id: 'penjumlahan',
      judul: 'Penjumlahan',
      ringkas: 'Menggabungkan beberapa kelompok benda lalu menghitung jumlah semuanya.',
      materi: [
        {
          judul: 'Apa itu penjumlahan?',
          isi: 'Penjumlahan adalah menggabungkan dua kelompok atau lebih menjadi satu, lalu menghitung jumlah semuanya. Tanda tambah (+) berarti "digabung", dan tanda sama dengan (=) menunjukkan hasilnya.',
          visualInteraktif: {
            jenis: 'apel',
            sebelum: {
              kelompok: ['🍎🍎🍎', '🍎🍎'],
              operator: '+',
              teks: '3 apel + 2 apel = ?',
              tombol: 'Gabungkan Apel'
            },
            sesudah: {
              kelompok: ['🍎🍎🍎🍎🍎'],
              teks: '3 apel + 2 apel = 5 apel!',
              tombol: 'Pisahkan Apel'
            }
          },
          contoh: [
            'Dibaca: tiga ditambah dua sama dengan lima'
          ]
        },
        {
          judul: 'Lompat maju di garis bilangan',
          isi: 'Mulai dari bilangan pertama, lalu lompat ke kanan sebanyak bilangan kedua. Angka tempat kamu berhenti adalah hasilnya.',
          contoh: [
            '4 + 3: mulai di 4, lompat 3 kali ke 5, 6, 7',
            'Jadi 4 + 3 = 7'
          ],
          tips: 'Mulailah dari bilangan yang lebih besar supaya lompatannya lebih sedikit.'
        },
        {
          judul: 'Penjumlahan bersusun',
          isi: 'Untuk bilangan dua angka, jumlahkan satuan dengan satuan dulu, lalu puluhan dengan puluhan. Jika hasil satuan 10 atau lebih, tulis angka satuannya dan simpan 1 ke kolom puluhan.',
          contoh: [
            '23 + 45: satuan 3 + 5 = 8, puluhan 2 + 4 = 6, hasilnya 68',
            '38 + 27: satuan 8 + 7 = 15 (tulis 5, simpan 1), puluhan 3 + 2 + 1 = 6, hasilnya 65'
          ]
        },
        {
          judul: 'Sifat pertukaran',
          isi: 'Pada penjumlahan, urutan bilangan boleh ditukar dan hasilnya tetap sama. Sifat ini disebut sifat pertukaran (komutatif).',
          contoh: [
            '5 + 3 = 8',
            '3 + 5 = 8'
          ]
        }
      ],
      soal: [
        {
          tanya: '6 + 3 = ...',
          opsi: ['8', '9', '10', '63'],
          jawaban: 1,
          petunjuk: 'Mulai dari 6, lalu lompat maju 3 kali.',
          pembahasan: 'Mulai dari 6, lompat 3 kali: 7, 8, 9. Jadi 6 + 3 = 9. Jawaban 63 salah karena angkanya hanya ditempel, bukan dijumlahkan.'
        },
        {
          tanya: 'Budi punya 7 kelereng. Kakaknya memberi 5 kelereng lagi. Berapa kelereng Budi sekarang?',
          opsi: ['11', '12', '13', '2'],
          jawaban: 1,
          petunjuk: 'Kata "memberi lagi" berarti jumlahnya bertambah.',
          pembahasan: 'Kelereng Budi bertambah, jadi kita jumlahkan: 7 + 5 = 12 kelereng. Jawaban 2 salah karena itu hasil pengurangan.'
        },
        {
          tanya: '24 + 35 = ...',
          opsi: ['59', '69', '58', '11'],
          jawaban: 0,
          petunjuk: 'Jumlahkan satuan (4 + 5) dulu, lalu puluhan (2 + 3).',
          pembahasan: 'Satuan: 4 + 5 = 9. Puluhan: 2 + 3 = 5. Hasilnya 59.'
        },
        {
          tanya: '47 + 26 = ...',
          opsi: ['63', '73', '613', '72'],
          jawaban: 1,
          petunjuk: 'Satuan 7 + 6 hasilnya lebih dari 10. Jangan lupa simpan 1.',
          pembahasan: 'Satuan: 7 + 6 = 13, tulis 3 dan simpan 1. Puluhan: 4 + 2 + 1 = 7. Hasilnya 73. Jawaban 63 lupa menambahkan simpanan 1.'
        },
        {
          tanya: 'Jika 8 + 4 = 12, maka 4 + 8 = ...',
          opsi: ['4', '8', '12', '16'],
          jawaban: 2,
          petunjuk: 'Ingat sifat pertukaran pada penjumlahan.',
          pembahasan: 'Urutan bilangan pada penjumlahan boleh ditukar dan hasilnya tetap sama. Jadi 4 + 8 = 12.'
        }
      ],
      rangkuman: [
        'Penjumlahan berarti menggabungkan, ditandai dengan tanda tambah (+).',
        'Di garis bilangan, penjumlahan berarti lompat maju ke kanan.',
        'Pada penjumlahan bersusun, hitung satuan dulu. Jika hasilnya 10 atau lebih, simpan 1 ke puluhan.',
        'Urutan bilangan boleh ditukar: 5 + 3 = 3 + 5.'
      ]
    },

    // ------------------------------------------------------------------
    {
      id: 'pengurangan',
      judul: 'Pengurangan',
      ringkas: 'Mengambil sebagian dari sebuah kelompok lalu menghitung sisanya.',
      materi: [
        {
          judul: 'Apa itu pengurangan?',
          isi: 'Pengurangan adalah mengambil sebagian benda dari sebuah kelompok, lalu menghitung sisanya. Tanda kurang (-) berarti "diambil" atau "dikurangi".',
          visualInteraktif: {
            jenis: 'balon',
            sebelum: {
              kelompok: ['🎈🎈🎈🎈🎈'],
              teks: 'Ada 5 balon. 2 balon siap terbang!',
              tombol: 'Terbangkan 2 Balon'
            },
            sesudah: {
              kelompok: ['🎈🎈🎈', '💨💨'],
              operator: '-',
              redupAkhir: true,
              teks: '5 balon - 2 balon terbang = 3 balon tersisa!',
              tombol: 'Kembalikan Balon'
            }
          },
          contoh: [
            'Dibaca: lima dikurangi dua sama dengan tiga'
          ]
        },
        {
          judul: 'Lompat mundur di garis bilangan',
          isi: 'Mulai dari bilangan pertama, lalu lompat ke kiri sebanyak bilangan kedua. Angka tempat kamu berhenti adalah hasilnya.',
          contoh: [
            '9 - 4: mulai di 9, lompat mundur 4 kali ke 8, 7, 6, 5',
            'Jadi 9 - 4 = 5'
          ]
        },
        {
          judul: 'Pengurangan bersusun dan meminjam',
          isi: 'Kurangi satuan dengan satuan, lalu puluhan dengan puluhan. Jika angka satuan di atas lebih kecil, pinjam 1 puluhan (sama dengan 10 satuan) dari kolom puluhan.',
          contoh: [
            '68 - 23: satuan 8 - 3 = 5, puluhan 6 - 2 = 4, hasilnya 45',
            '52 - 17: 2 lebih kecil dari 7, pinjam 1 puluhan sehingga 12 - 7 = 5. Puluhan tinggal 4, lalu 4 - 1 = 3, hasilnya 35'
          ]
        },
        {
          judul: 'Cek jawaban dengan penjumlahan',
          isi: 'Pengurangan adalah kebalikan dari penjumlahan. Hasil pengurangan ditambah bilangan pengurangnya harus kembali ke bilangan awal.',
          contoh: [
            '12 - 5 = 7',
            'Cek: 7 + 5 = 12, berarti jawabannya benar'
          ],
          tips: 'Berbeda dengan penjumlahan, urutan pada pengurangan tidak boleh ditukar: 5 - 3 tidak sama dengan 3 - 5.'
        }
      ],
      soal: [
        {
          tanya: '9 - 4 = ...',
          opsi: ['4', '5', '6', '13'],
          jawaban: 1,
          petunjuk: 'Mulai dari 9, lalu lompat mundur 4 kali.',
          pembahasan: 'Mulai dari 9, lompat mundur 4 kali: 8, 7, 6, 5. Jadi 9 - 4 = 5. Jawaban 13 salah karena itu hasil penjumlahan.'
        },
        {
          tanya: 'Ani punya 15 permen. Ia memberikan 6 permen kepada adiknya. Berapa sisa permen Ani?',
          opsi: ['9', '11', '21', '8'],
          jawaban: 0,
          petunjuk: 'Kata "memberikan" berarti permen Ani berkurang.',
          pembahasan: 'Permen Ani berkurang, jadi 15 - 6 = 9 permen. Cek: 9 + 6 = 15.'
        },
        {
          tanya: '76 - 34 = ...',
          opsi: ['42', '32', '43', '110'],
          jawaban: 0,
          petunjuk: 'Kurangi satuan (6 - 4) dulu, lalu puluhan (7 - 3).',
          pembahasan: 'Satuan: 6 - 4 = 2. Puluhan: 7 - 3 = 4. Hasilnya 42.'
        },
        {
          tanya: '63 - 28 = ...',
          opsi: ['45', '35', '25', '34'],
          jawaban: 1,
          petunjuk: '3 lebih kecil dari 8, jadi pinjam 1 puluhan dulu.',
          pembahasan: 'Pinjam 1 puluhan: 13 - 8 = 5. Puluhan 6 tinggal 5, lalu 5 - 2 = 3. Hasilnya 35. Jawaban 45 muncul jika kita salah membalik 8 - 3 dan lupa meminjam.'
        },
        {
          tanya: 'Hasil 14 - 5 = 9 bisa dicek kebenarannya dengan ...',
          opsi: ['9 + 5 = 14', '14 + 5 = 19', '9 - 5 = 4', '14 + 9 = 23'],
          jawaban: 0,
          petunjuk: 'Pengurangan adalah kebalikan dari penjumlahan.',
          pembahasan: 'Hasil (9) ditambah bilangan pengurang (5) harus kembali ke bilangan awal (14). Karena 9 + 5 = 14, berarti 14 - 5 = 9 benar.'
        }
      ],
      rangkuman: [
        'Pengurangan berarti mengambil sebagian, ditandai dengan tanda kurang (-).',
        'Di garis bilangan, pengurangan berarti lompat mundur ke kiri.',
        'Pada pengurangan bersusun, jika satuan atas lebih kecil, pinjam 1 puluhan (10 satuan).',
        'Cek hasil pengurangan dengan penjumlahan. Urutan pada pengurangan tidak boleh ditukar.'
      ]
    },

    // ------------------------------------------------------------------
    {
      id: 'perkalian',
      judul: 'Perkalian',
      ringkas: 'Cara cepat menjumlahkan bilangan yang sama berulang kali.',
      materi: [
        {
          judul: 'Perkalian adalah penjumlahan berulang',
          isi: 'Perkalian adalah cara cepat menjumlahkan bilangan yang sama berulang kali. 3 × 4 artinya ada 3 kelompok dan setiap kelompok berisi 4 benda.',
          visualInteraktif: {
            jenis: 'kue_kali',
            sebelum: {
              kelompok: ['🍪🍪🍪🍪', '🍪🍪🍪🍪', '🍪🍪🍪🍪'],
              operator: '+',
              teks: '3 kelompok × 4 kue = 4 + 4 + 4',
              tombol: 'Hitung Semua (3 × 4)'
            },
            sesudah: {
              kelompok: ['🍪🍪🍪🍪🍪🍪🍪🍪🍪🍪🍪🍪'],
              teks: '3 × 4 = 12 kue semuanya!',
              tombol: 'Pisahkan 3 Kelompok'
            }
          },
          contoh: [
            'Dibaca: tiga kali empat sama dengan dua belas'
          ]
        },
        {
          judul: 'Susunan baris dan kolom',
          isi: 'Benda yang disusun rapi dalam baris bisa dihitung dengan perkalian: banyak baris dikali banyak benda di setiap baris.',
          contoh: [
            'Kursi kelas: 4 baris, setiap baris ada 5 kursi',
            '4 × 5 = 20 kursi'
          ]
        },
        {
          judul: 'Trik perkalian',
          isi: 'Beberapa perkalian punya pola yang mudah diingat.',
          contoh: [
            'Dikali 1 hasilnya bilangan itu sendiri: 7 × 1 = 7',
            'Dikali 0 hasilnya selalu 0: 9 × 0 = 0',
            'Dikali 10 tinggal tambahkan 0 di belakang: 6 × 10 = 60',
            'Urutan boleh ditukar: 2 × 6 = 6 × 2 = 12'
          ]
        }
      ],
      soal: [
        {
          tanya: '4 × 3 = ...',
          opsi: ['7', '12', '34', '1'],
          jawaban: 1,
          petunjuk: '4 × 3 sama dengan 3 + 3 + 3 + 3.',
          pembahasan: '4 × 3 = 3 + 3 + 3 + 3 = 12. Jawaban 7 salah karena itu hasil 4 + 3, bukan 4 × 3.'
        },
        {
          tanya: '5 + 5 + 5 + 5 + 5 + 5 sama dengan ...',
          opsi: ['6 × 5', '5 × 5', '6 + 5', '5 × 4'],
          jawaban: 0,
          petunjuk: 'Hitung ada berapa angka 5 yang dijumlahkan.',
          pembahasan: 'Ada 6 angka 5 yang dijumlahkan, jadi bentuk perkaliannya 6 × 5 = 30.'
        },
        {
          tanya: 'Di taman ada 4 baris bunga. Setiap baris ada 6 bunga. Berapa banyak bunga semuanya?',
          opsi: ['10', '24', '20', '46'],
          jawaban: 1,
          petunjuk: 'Banyak baris dikali banyak bunga di setiap baris.',
          pembahasan: '4 baris × 6 bunga = 24 bunga. Jawaban 10 salah karena itu hasil 4 + 6.'
        },
        {
          tanya: '8 × 0 = ...',
          opsi: ['8', '0', '1', '80'],
          jawaban: 1,
          petunjuk: 'Bilangan apa pun dikali 0 hasilnya selalu sama.',
          pembahasan: '8 × 0 berarti 8 kelompok yang masing-masing berisi 0 benda, jadi totalnya 0.'
        },
        {
          tanya: '7 × 10 = ...',
          opsi: ['17', '70', '710', '700'],
          jawaban: 1,
          petunjuk: 'Dikali 10, tambahkan satu angka 0 di belakang.',
          pembahasan: 'Bilangan dikali 10 cukup ditambah satu angka 0 di belakangnya: 7 × 10 = 70.'
        }
      ],
      rangkuman: [
        'Perkalian adalah penjumlahan berulang: 3 × 4 = 4 + 4 + 4 = 12.',
        'Susunan baris dihitung dengan banyak baris × isi setiap baris.',
        'Dikali 1 hasilnya tetap, dikali 0 hasilnya 0, dikali 10 tambahkan 0 di belakang.',
        'Urutan pada perkalian boleh ditukar: 2 × 6 = 6 × 2.'
      ]
    },

    // ------------------------------------------------------------------
    {
      id: 'pembagian',
      judul: 'Pembagian',
      ringkas: 'Membagi sejumlah benda ke beberapa kelompok sama banyak.',
      materi: [
        {
          judul: 'Pembagian adalah membagi sama banyak',
          isi: 'Pembagian adalah membagi sejumlah benda ke beberapa kelompok sehingga setiap kelompok mendapat bagian yang sama banyak. Di Indonesia, tanda bagi biasa ditulis dengan titik dua (:).',
          visualInteraktif: {
            jenis: 'kue_bagi',
            sebelum: {
              kelompok: ['🍰🍰🍰🍰🍰🍰🍰🍰🍰🍰🍰🍰'],
              teks: '12 kue utuh siap dibagi rata ke 3 piring',
              tombol: 'Bagi ke 3 Piring'
            },
            sesudah: {
              kelompok: ['🍰🍰🍰🍰', '🍰🍰🍰🍰', '🍰🍰🍰🍰'],
              teks: '12 : 3 = 4 kue di setiap piring!',
              tombol: 'Satukan Kue Lagi'
            }
          },
          contoh: [
            'Dibaca: dua belas dibagi tiga sama dengan empat'
          ]
        },
        {
          judul: 'Pembagian adalah pengurangan berulang',
          isi: 'Kurangi terus bilangan awal dengan bilangan pembagi sampai habis. Banyaknya pengurangan itulah hasilnya.',
          contoh: [
            '8 : 2 berarti 8 - 2 - 2 - 2 - 2 = 0',
            'Ada 4 kali pengurangan, jadi 8 : 2 = 4'
          ]
        },
        {
          judul: 'Hubungan dengan perkalian',
          isi: 'Pembagian adalah kebalikan dari perkalian. Untuk mencari 20 : 5, tanyakan: 5 dikali berapa hasilnya 20?',
          contoh: [
            '5 × 4 = 20, maka 20 : 5 = 4',
            'Dibagi 1 hasilnya bilangan itu sendiri: 9 : 1 = 9',
            'Dibagi dirinya sendiri hasilnya 1: 6 : 6 = 1'
          ],
          tips: 'Hafal perkalian akan sangat membantu saat mengerjakan pembagian.'
        }
      ],
      soal: [
        {
          tanya: '10 : 2 = ...',
          opsi: ['5', '8', '12', '20'],
          jawaban: 0,
          petunjuk: '2 dikali berapa hasilnya 10?',
          pembahasan: 'Karena 2 × 5 = 10, maka 10 : 2 = 5. Jawaban 8 dan 12 adalah hasil pengurangan dan penjumlahan.'
        },
        {
          tanya: 'Ibu membagikan 18 jeruk sama banyak kepada 3 anak. Berapa jeruk yang diterima setiap anak?',
          opsi: ['5', '6', '15', '21'],
          jawaban: 1,
          petunjuk: 'Bagikan 18 ke 3 kelompok sama banyak: 18 : 3.',
          pembahasan: '18 : 3 = 6 karena 3 × 6 = 18. Jadi setiap anak menerima 6 jeruk.'
        },
        {
          tanya: 'Jika 4 × 7 = 28, maka 28 : 4 = ...',
          opsi: ['4', '7', '24', '32'],
          jawaban: 1,
          petunjuk: 'Pembagian adalah kebalikan dari perkalian.',
          pembahasan: 'Karena 4 × 7 = 28, maka 28 : 4 = 7.'
        },
        {
          tanya: '15 : 15 = ...',
          opsi: ['0', '1', '15', '30'],
          jawaban: 1,
          petunjuk: 'Bilangan dibagi dirinya sendiri.',
          pembahasan: 'Bilangan (selain 0) yang dibagi dengan dirinya sendiri hasilnya selalu 1. Jadi 15 : 15 = 1.'
        },
        {
          tanya: 'Ada 24 pensil. Setiap kotak diisi 8 pensil. Berapa kotak yang dibutuhkan?',
          opsi: ['3', '4', '16', '32'],
          jawaban: 0,
          petunjuk: 'Kurangi 24 dengan 8 berulang kali sampai habis.',
          pembahasan: '24 : 8 = 3 karena 8 × 3 = 24. Jadi dibutuhkan 3 kotak.'
        }
      ],
      rangkuman: [
        'Pembagian berarti membagi sama banyak, ditandai dengan titik dua (:).',
        'Pembagian bisa dihitung dengan pengurangan berulang sampai habis.',
        'Pembagian adalah kebalikan perkalian: 5 × 4 = 20, maka 20 : 5 = 4.',
        'Dibagi 1 hasilnya tetap, dibagi dirinya sendiri hasilnya 1.'
      ]
    },

    // ------------------------------------------------------------------
    {
      id: 'hitung-campuran',
      judul: 'Operasi Hitung Campuran',
      ringkas: 'Urutan mengerjakan soal yang berisi beberapa operasi sekaligus.',
      materi: [
        {
          judul: 'Aturan urutan pengerjaan',
          isi: 'Jika dalam satu soal ada beberapa operasi, kerjakan dengan urutan: (1) yang di dalam tanda kurung dulu, (2) perkalian dan pembagian, (3) penjumlahan dan pengurangan.',
          contoh: [
            '2 + 3 × 4 = 2 + 12 = 14 (bukan 20)',
            '(2 + 3) × 4 = 5 × 4 = 20'
          ]
        },
        {
          judul: 'Operasi setingkat dikerjakan dari kiri',
          isi: 'Penjumlahan dan pengurangan itu setingkat. Perkalian dan pembagian juga setingkat. Jika operasinya setingkat, kerjakan berurutan dari kiri ke kanan.',
          contoh: [
            '10 - 4 + 3 = 6 + 3 = 9',
            '12 : 3 × 2 = 4 × 2 = 8'
          ]
        },
        {
          judul: 'Menyelesaikan soal cerita',
          isi: 'Baca soal dengan teliti, ubah menjadi kalimat matematika, lalu hitung sesuai aturan urutan pengerjaan.',
          contoh: [
            'Rina membeli 3 bungkus permen, isi setiap bungkus 5 permen. Lalu ia makan 4 permen.',
            'Kalimat matematika: 3 × 5 - 4 = 15 - 4 = 11 permen'
          ],
          tips: 'Garis bawahi kata kunci: "setiap" biasanya perkalian, "dibagi rata" pembagian, "lagi" penjumlahan, "dimakan" atau "hilang" pengurangan.'
        }
      ],
      soal: [
        {
          tanya: '5 + 2 × 3 = ...',
          opsi: ['21', '11', '13', '10'],
          jawaban: 1,
          petunjuk: 'Kerjakan perkalian 2 × 3 lebih dulu.',
          pembahasan: 'Perkalian dulu: 2 × 3 = 6. Lalu 5 + 6 = 11. Jawaban 21 salah karena penjumlahan dikerjakan lebih dulu.'
        },
        {
          tanya: '(6 + 4) × 2 = ...',
          opsi: ['14', '20', '12', '24'],
          jawaban: 1,
          petunjuk: 'Kerjakan yang di dalam kurung dulu.',
          pembahasan: 'Kurung dulu: 6 + 4 = 10. Lalu 10 × 2 = 20. Jawaban 14 salah karena tanda kurungnya diabaikan.'
        },
        {
          tanya: '20 - 8 + 5 = ...',
          opsi: ['7', '17', '33', '13'],
          jawaban: 1,
          petunjuk: 'Pengurangan dan penjumlahan setingkat, kerjakan dari kiri.',
          pembahasan: 'Dari kiri: 20 - 8 = 12, lalu 12 + 5 = 17. Jawaban 7 salah karena 8 + 5 dikerjakan lebih dulu.'
        },
        {
          tanya: '18 : 3 + 4 = ...',
          opsi: ['6', '10', '22', '25'],
          jawaban: 1,
          petunjuk: 'Pembagian dikerjakan sebelum penjumlahan.',
          pembahasan: 'Pembagian dulu: 18 : 3 = 6. Lalu 6 + 4 = 10.'
        },
        {
          tanya: 'Ayah membeli 4 kotak telur, setiap kotak berisi 6 telur. Ternyata 5 telur pecah. Berapa telur yang masih bagus?',
          opsi: ['19', '29', '15', '24'],
          jawaban: 0,
          petunjuk: 'Kalimat matematikanya: 4 × 6 - 5.',
          pembahasan: 'Jumlah telur: 4 × 6 = 24. Telur yang pecah dikurangi: 24 - 5 = 19 telur.'
        }
      ],
      rangkuman: [
        'Urutan pengerjaan: kurung, lalu kali dan bagi, lalu tambah dan kurang.',
        'Operasi yang setingkat dikerjakan dari kiri ke kanan.',
        'Ubah soal cerita menjadi kalimat matematika sebelum menghitung.'
      ]
    }
  ]
});
