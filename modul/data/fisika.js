/*
 * Modul: Fisika Dasar (FIS) - Vektor, Gerak, Gaya, Energi, Gelombang, Listrik
 * Disusun ringkas untuk papan 3D VR (teks ASCII, <= 450 karakter per bagian materi)
 * sekaligus mendorong latihan corat-coret sketsa vektor & perhitungan 3D.
 */
window.MODUL_PEMBELAJARAN = window.MODUL_PEMBELAJARAN || [];
window.MODUL_PEMBELAJARAN.push({
  id: 'fisika',
  nama: 'Fisika Dasar',
  singkatan: 'FIS',
  jenjang: 'SMP / SMA Awal',
  bab: [
    // ------------------------------------------------------------------
    {
      id: 'vektor-gerak',
      judul: 'Vektor & Gerak Lurus',
      ringkas: 'Membedakan skalar dan vektor, menggambar vektor 3D, serta menghitung kelajuan GLB.',
      materi: [
        {
          judul: 'Besaran Skalar dan Vektor',
          isi: 'Skalar hanya memiliki nilai (contoh: massa 5 kg, suhu 30 C). Vektor memiliki nilai dan arah (contoh: gaya 10 N ke kanan, perpindahan 4 m ke utara).',
          contoh: [
            'Jarak = skalar (hanya panjang lintasan)',
            'Perpindahan = vektor (garis lurus awal ke akhir)'
          ],
          tips: 'Coba gambar panah vektor ke kanan lalu ke atas di udara pakai pena 3D!'
        },
        {
          judul: 'Menggambar Resultan Vektor',
          isi: 'Dua vektor dapat dijumlahkan dengan metode segitiga (ujung bertemu pangkal). Resultan ditarik dari pangkal vektor pertama ke ujung vektor terakhir.',
          contoh: [
            'Ke kanan 3 m lalu ke atas 4 m -> resultan miring = akar(3^2 + 4^2) = 5 m'
          ]
        },
        {
          judul: 'Kelajuan & Kecepatan (GLB)',
          isi: 'Pada Gerak Lurus Beraturan (GLB), kecepatan benda selalu tetap. Rumusnya v = s / t, dengan s jarak/perpindahan (m) dan t waktu (s).',
          contoh: [
            'Mobil menempuh 100 m dalam 5 s -> v = 100 / 5 = 20 m/s',
            'Jarak tempuh s = v x t'
          ]
        }
      ],
      soal: [
        {
          tanya: 'Manakah yang termasuk besaran vektor?',
          opsi: ['Massa', 'Suhu', 'Perpindahan', 'Waktu'],
          jawaban: 2,
          petunjuk: 'Cari besaran yang mempunyai besar sekaligus arah.',
          pembahasan: 'Perpindahan memiliki besar dan arah, sehingga termasuk vektor. Massa, suhu, dan waktu hanya punya nilai (skalar).'
        },
        {
          tanya: 'Seseorang berjalan 6 m ke timur lalu 8 m ke utara. Berapa besar perpindahannya?',
          opsi: ['14 m', '10 m', '2 m', '48 m'],
          jawaban: 1,
          petunjuk: 'Gunakan rumus Pythagoras pada segitiga siku-siku (sisi miring).',
          pembahasan: 'Perpindahan = akar(6^2 + 8^2) = akar(36 + 64) = akar(100) = 10 m.'
        },
        {
          tanya: 'Sebuah sepeda bergerak lurus sejauh 120 meter dalam waktu 15 detik. Berapa kecepatannya?',
          opsi: ['6 m/s', '8 m/s', '10 m/s', '135 m/s'],
          jawaban: 1,
          petunjuk: 'Gunakan rumus v = s / t.',
          pembahasan: 'v = s / t = 120 / 15 = 8 m/s.'
        },
        {
          tanya: 'Benda bergerak GLB dengan kecepatan 12 m/s selama 10 detik. Jarak yang ditempuh adalah...',
          opsi: ['1,2 m', '22 m', '120 m', '1,2 km'],
          jawaban: 2,
          petunjuk: 'Gunakan s = v x t.',
          pembahasan: 's = v x t = 12 x 10 = 120 meter.'
        }
      ],
      rangkuman: [
        'Skalar punya nilai saja; vektor punya nilai dan arah.',
        'Vektor tegak lurus dijumlahkan dengan teorema Pythagoras.',
        'Rumus gerak lurus beraturan: v = s / t.'
      ]
    },

    // ------------------------------------------------------------------
    {
      id: 'gaya-newton',
      judul: 'Gaya & Hukum Newton',
      ringkas: 'Menghitung resultan gaya dan memahami Hukum I, II, serta III Newton.',
      materi: [
        {
          judul: 'Konsep Gaya dan Resultannya',
          isi: 'Gaya adalah tarikan atau dorongan (satuan Newton, N). Gaya searah dijumlahkan (R = F1 + F2), sedangkan gaya berlawanan arah dikurangkan (R = F1 - F2).',
          contoh: [
            'Dorong kanan 20 N dan kanan 15 N -> R = 35 N ke kanan',
            'Tarik kanan 25 N lawan kiri 10 N -> R = 15 N ke kanan'
          ],
          tips: 'Coret-coret arah gaya panah kiri dan kanan dengan tinta warna berbeda!'
        },
        {
          judul: 'Hukum I & III Newton',
          isi: 'Hukum I (Kelembaman): benda diam tetap diam jika resultan gaya = 0. Hukum III (Aksi-Reaksi): setiap gaya aksi menimbulkan reaksi sama besar tetapi berlawanan arah.',
          contoh: [
            'Penumpang terdorong ke depan saat bus mengerem mendadak (Hukum I)',
            'Roket terdorong naik saat gas menyembur ke bawah (Hukum III)'
          ]
        },
        {
          judul: 'Hukum II Newton (F = m x a)',
          isi: 'Percepatan benda berbanding lurus dengan gaya total dan berbanding terbalik dengan massanya: F = m x a (atau a = F / m).',
          contoh: [
            'Massa 4 kg didorong gaya 20 N -> a = 20 / 4 = 5 m/s^2'
          ]
        }
      ],
      soal: [
        {
          tanya: 'Ani mendorong meja ke kanan dengan 30 N, Budi mendorong berlawanan ke kiri dengan 12 N. Resultan gayanya...',
          opsi: ['42 N ke kanan', '18 N ke kanan', '18 N ke kiri', '42 N ke kiri'],
          jawaban: 1,
          petunjuk: 'Dua gaya berlawanan arah dikurangkan, arah ikut yang lebih besar.',
          pembahasan: 'R = 30 N - 12 N = 18 N ke arah kanan (gaya Ani lebih besar).'
        },
        {
          tanya: 'Gaya sebesar 24 N bekerja pada benda bermassa 6 kg. Berapa percepatannya?',
          opsi: ['4 m/s^2', '18 m/s^2', '30 m/s^2', '144 m/s^2'],
          jawaban: 0,
          petunjuk: 'Gunakan Hukum II Newton: a = F / m.',
          pembahasan: 'a = F / m = 24 / 6 = 4 m/s^2.'
        },
        {
          tanya: 'Sebuah benda tetap diam ketika ditarik dari dua arah sama kuat. Ini sesuai dengan...',
          opsi: ['Hukum I Newton', 'Hukum II Newton', 'Hukum Pascal', 'Hukum Ohm'],
          jawaban: 0,
          petunjuk: 'Resultan gaya nol membuat benda mempertahankan keadaannya.',
          pembahasan: 'Hukum I Newton (kelembaman) menyatakan benda diam tetap diam bila resultan gaya sama dengan nol.'
        },
        {
          tanya: 'Untuk mempercepat troli bermassa 10 kg sebesar 3 m/s^2, gaya yang dibutuhkan adalah...',
          opsi: ['3,3 N', '7 N', '13 N', '30 N'],
          jawaban: 3,
          petunjuk: 'Hitung dengan F = m x a.',
          pembahasan: 'F = m x a = 10 x 3 = 30 N.'
        }
      ],
      rangkuman: [
        'Resultan gaya searah dijumlahkan, berlawanan dikurangkan.',
        'Hukum II Newton: F = m x a.',
        'Hukum I tentang kelembaman; Hukum III tentang aksi-reaksi.'
      ]
    },

    // ------------------------------------------------------------------
    {
      id: 'usaha-energi',
      judul: 'Usaha & Energi',
      ringkas: 'Menghitung usaha mekanik, energi kinetik, dan energi potensial gravitasi.',
      materi: [
        {
          judul: 'Usaha (Work)',
          isi: 'Usaha terjadi jika gaya menyebabkan perpindahan searah gaya. Rumusnya W = F x s (satuan Joule, J). Jika benda tidak berpindah (s = 0), usahanya nol.',
          contoh: [
            'Mendorong kotak 50 N hingga bergeser 4 m -> W = 50 x 4 = 200 J'
          ]
        },
        {
          judul: 'Energi Kinetik (Gerak)',
          isi: 'Setiap benda yang bergerak memiliki energi kinetik: Ek = 0,5 x m x v^2. Semakin cepat gerak benda, energi kinetiknya meningkat kuadrat.',
          contoh: [
            'Bola 2 kg melaju 3 m/s -> Ek = 0,5 x 2 x 3^2 = 9 J'
          ],
          tips: 'Kuadratkan dulu nilai v (v x v), baru kalikan 0,5 x m!'
        },
        {
          judul: 'Energi Potensial Gravitasi',
          isi: 'Benda pada ketinggian h memiliki energi potensial: Ep = m x g x h, dengan g percepatan gravitasi (umumnya 10 m/s^2).',
          contoh: [
            'Kelapa 2 kg di ketinggian 5 m (g = 10) -> Ep = 2 x 10 x 5 = 100 J'
          ]
        }
      ],
      soal: [
        {
          tanya: 'Gaya 40 N menggeser lemari sejauh 3 meter. Usaha yang dilakukan adalah...',
          opsi: ['13,3 J', '43 J', '120 J', '360 J'],
          jawaban: 2,
          petunjuk: 'Kalikan gaya dan perpindahan (W = F x s).',
          pembahasan: 'W = F x s = 40 x 3 = 120 Joule.'
        },
        {
          tanya: 'Benda bermassa 4 kg bergerak dengan kecepatan 5 m/s. Energi kinetiknya adalah...',
          opsi: ['10 J', '20 J', '50 J', '100 J'],
          jawaban: 2,
          petunjuk: 'Ek = 0,5 x m x v^2.',
          pembahasan: 'Ek = 0,5 x 4 x 5^2 = 2 x 25 = 50 Joule.'
        },
        {
          tanya: 'Buah bermassa 3 kg berada di pohon setinggi 4 m (g = 10 m/s^2). Energi potensialnya adalah...',
          opsi: ['12 J', '70 J', '120 J', '17 J'],
          jawaban: 2,
          petunjuk: 'Ep = m x g x h.',
          pembahasan: 'Ep = 3 x 10 x 4 = 120 Joule.'
        },
        {
          tanya: 'Seseorang mendorong tembok sekuat 200 N, namun tembok tidak bergeser sama sekali. Usahanya adalah...',
          opsi: ['0 J', '200 J', '100 J', '400 J'],
          jawaban: 0,
          petunjuk: 'Ingat syarat usaha: harus ada perpindahan (s).',
          pembahasan: 'Karena perpindahan s = 0, maka W = 200 x 0 = 0 Joule.'
        }
      ],
      rangkuman: [
        'Usaha: W = F x s (nol jika benda tidak berpindah).',
        'Energi kinetik: Ek = 0,5 x m x v^2.',
        'Energi potensial: Ep = m x g x h.'
      ]
    },

    // ------------------------------------------------------------------
    {
      id: 'gelombang-bunyi',
      judul: 'Gelombang & Bunyi',
      ringkas: 'Memahami puncak-lembah gelombang, frekuensi, periode, dan cepat rambat.',
      materi: [
        {
          judul: 'Mengenal Bentuk Gelombang',
          isi: 'Gelombang adalah getaran yang merambat. Pada gelombang transversal (seperti tali atau sin(x)), satu gelombang terdiri dari 1 puncak dan 1 lembah.',
          contoh: [
            'Jarak 1 puncak + 1 lembah = 1 panjang gelombang (lambda)'
          ],
          tips: 'Sketsa kurva naik-turun di depanmu atau plot sin(x) di tab Grafik 2D/3D!'
        },
        {
          judul: 'Frekuensi dan Periode',
          isi: 'Frekuensi (f, satuan Hz) ialah banyak getaran per detik: f = n / t. Periode (T, satuan s) ialah waktu satu getaran: T = 1 / f.',
          contoh: [
            '20 getaran dalam 4 detik -> f = 20 / 4 = 5 Hz, dan T = 1 / 5 = 0,2 s'
          ]
        },
        {
          judul: 'Cepat Rambat Gelombang',
          isi: 'Kecepatan rambat gelombang dirumuskan sebagai v = lambda x f (panjang gelombang dikali frekuensi), atau v = lambda / T.',
          contoh: [
            'Panjang gelombang 2 m dan frekuensi 10 Hz -> v = 2 x 10 = 20 m/s'
          ]
        }
      ],
      soal: [
        {
          tanya: 'Sebuah pegas bergetar 30 kali dalam waktu 6 detik. Frekuensinya adalah...',
          opsi: ['0,2 Hz', '5 Hz', '24 Hz', '180 Hz'],
          jawaban: 1,
          petunjuk: 'Frekuensi f = jumlah getaran (n) dibagi waktu (t).',
          pembahasan: 'f = n / t = 30 / 6 = 5 Hz.'
        },
        {
          tanya: 'Jika frekuensi suatu bunyi 4 Hz, maka periodenya adalah...',
          opsi: ['0,25 s', '0,4 s', '4 s', '16 s'],
          jawaban: 0,
          petunjuk: 'Periode T = 1 / f.',
          pembahasan: 'T = 1 / 4 = 0,25 detik.'
        },
        {
          tanya: 'Gelombang memiliki panjang gelombang 3 meter dan frekuensi 8 Hz. Cepat rambatnya...',
          opsi: ['2,6 m/s', '11 m/s', '24 m/s', '5 m/s'],
          jawaban: 2,
          petunjuk: 'Kalikan panjang gelombang dan frekuensi (v = lambda x f).',
          pembahasan: 'v = 3 x 8 = 24 m/s.'
        },
        {
          tanya: 'Satu gelombang transversal penuh terdiri atas...',
          opsi: ['1 puncak saja', '1 lembah saja', '1 puncak dan 1 lembah', '2 puncak dan 1 lembah'],
          jawaban: 2,
          petunjuk: 'Bayangkan satu siklus penuh grafik sinus dari 0 kembali ke 0 lagi.',
          pembahasan: 'Satu panjang gelombang transversal terdiri dari tepat 1 bukit (puncak) dan 1 lembah.'
        }
      ],
      rangkuman: [
        '1 gelombang transversal = 1 puncak + 1 lembah.',
        'Frekuensi f = n / t (Hz) dan periode T = 1 / f (s).',
        'Cepat rambat gelombang: v = lambda x f.'
      ]
    },

    // ------------------------------------------------------------------
    {
      id: 'listrik-sederhana',
      judul: 'Listrik Sederhana',
      ringkas: 'Memahami arus listrik, Hukum Ohm (V = I x R), dan rangkaian seri-paralel.',
      materi: [
        {
          judul: 'Arus Listrik dan Hukum Ohm',
          isi: 'Arus listrik (I, Ampere) mengalir dari potensial tinggi ke rendah. Hukum Ohm menghubungkan tegangan (V, Volt), arus (I), dan hambatan (R, Ohm): V = I x R.',
          contoh: [
            'Lampu 6 Ohm dialiri arus 2 A -> V = 2 x 6 = 12 Volt',
            'Mencari arus: I = V / R'
          ]
        },
        {
          judul: 'Rangkaian Seri vs Paralel',
          isi: 'Pada rangkaian seri, hambatan berderet sehingga hambatan total dijumlahkan: R_s = R1 + R2. Pada paralel, arus terbagi ke beberapa cabang dan lampu tetap menyala walau satu mati.',
          contoh: [
            'Seri 4 Ohm + 6 Ohm -> R_total = 10 Ohm',
            'Paralel 6 Ohm dan 6 Ohm -> R_total = 3 Ohm'
          ],
          tips: 'Gambar skema jalur kabel seri vs bercabang paralel pakai pena 3D!'
        },
        {
          judul: 'Daya Listrik',
          isi: 'Daya listrik (P, Watt) adalah laju energi listrik tiap detik: P = V x I.',
          contoh: [
            'Alat 12 V dialiri arus 0,5 A -> P = 12 x 0,5 = 6 Watt'
          ]
        }
      ],
      soal: [
        {
          tanya: 'Hambatan 5 Ohm diberi tegangan 15 Volt. Arus yang mengalir sebesar...',
          opsi: ['3 A', '10 A', '20 A', '75 A'],
          jawaban: 0,
          petunjuk: 'Gunakan Hukum Ohm: I = V / R.',
          pembahasan: 'I = V / R = 15 / 5 = 3 Ampere.'
        },
        {
          tanya: 'Dua resistor 8 Ohm dan 12 Ohm disusun SERI. Hambatan totalnya adalah...',
          opsi: ['4 Ohm', '4,8 Ohm', '20 Ohm', '96 Ohm'],
          jawaban: 2,
          petunjuk: 'Pada rangkaian seri, hambatan cukup dijumlahkan.',
          pembahasan: 'R_seri = R1 + R2 = 8 + 12 = 20 Ohm.'
        },
        {
          tanya: 'Kelebihan rangkaian paralel untuk lampu rumah adalah...',
          opsi: ['Kabel lebih hemat', 'Jika satu lampu mati, lampu lain tetap menyala', 'Hambatan makin besar', 'Tegangan terbagi kecil'],
          jawaban: 1,
          petunjuk: 'Setiap cabang pada paralel terhubung langsung ke sumber tegangan.',
          pembahasan: 'Karena tiap cabang independen, mematikan satu lampu tidak memutus arus ke cabang lampu lain.'
        },
        {
          tanya: 'Lampu bekerja pada tegangan 10 Volt dengan arus 2 Ampere. Dayanya adalah...',
          opsi: ['5 Watt', '8 Watt', '12 Watt', '20 Watt'],
          jawaban: 3,
          petunjuk: 'Hitung dengan rumus daya P = V x I.',
          pembahasan: 'P = V x I = 10 x 2 = 20 Watt.'
        }
      ],
      rangkuman: [
        'Hukum Ohm: V = I x R.',
        'Rangkaian seri menjumlahkan hambatan; paralel membagi cabang arus.',
        'Daya listrik: P = V x I.'
      ]
    }
  ]
});
