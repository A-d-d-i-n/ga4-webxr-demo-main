/*
 * Modul: Kimia Dasar (KIM) - Atom, Bentuk Molekul, Persamaan Reaksi, Mol, Asam Basa
 * Disusun ringkas untuk papan 3D VR (teks ASCII, <= 450 karakter per bagian materi)
 * sekaligus mendorong corat-coret orbit elektron, struktur Lewis, dan penyetaraan reaksi.
 */
window.MODUL_PEMBELAJARAN = window.MODUL_PEMBELAJARAN || [];
window.MODUL_PEMBELAJARAN.push({
  id: 'kimia',
  nama: 'Kimia Dasar',
  singkatan: 'KIM',
  jenjang: 'SMA Kelas 10',
  bab: [
    // ------------------------------------------------------------------
    {
      id: 'struktur-atom',
      judul: 'Struktur Atom',
      ringkas: 'Mengenal proton, neutron, elektron, nomor massa, dan konfigurasi kulit atom.',
      materi: [
        {
          judul: 'Partikel Penyusun Atom',
          isi: 'Atom terdiri atas inti bermuatan positif (proton + neutron) dan elektron bermuatan negatif yang mengelilingi inti pada kulit atom.',
          contoh: [
            'Proton (+) dan Neutron (0) berada di inti',
            'Elektron (-) bergerak pada lintasan kulit atom'
          ],
          tips: 'Gambar inti dan lingkaran orbit elektron 3D di sekelilingmu dengan pena!'
        },
        {
          judul: 'Nomor Atom (Z) & Nomor Massa (A)',
          isi: 'Nomor atom (Z) menyatakan jumlah proton (sama dengan jumlah elektron pada atom netral). Nomor massa (A) adalah jumlah proton + neutron.',
          contoh: [
            'Karbon (Z = 6, A = 12) -> 6 proton, 6 elektron, neutron = 12 - 6 = 6'
          ]
        },
        {
          judul: 'Konfigurasi Kulit Elektron',
          isi: 'Elektron mengisi kulit mulai dari yang terdalam (K, L, M): maksimal kulit K = 2, kulit L = 8, kulit M = 18. Elektron di kulit terluar disebut elektron valensi.',
          contoh: [
            'Natrium (Z = 11): konfigurasi 2 . 8 . 1 (valensi = 1)',
            'Oksigen (Z = 8): konfigurasi 2 . 6 (valensi = 6)'
          ]
        }
      ],
      soal: [
        {
          tanya: 'Partikel atom yang bermuatan negatif dan mengelilingi inti disebut...',
          opsi: ['Proton', 'Neutron', 'Elektron', 'Nukleon'],
          jawaban: 2,
          petunjuk: 'Inti berisi proton (+) dan neutron (netral).',
          pembahasan: 'Elektron bermuatan negatif dan bergerak pada kulit di sekitar inti atom.'
        },
        {
          tanya: 'Atom Nitrogen mempunyai Z = 7 dan nomor massa A = 14. Berapa jumlah neutronnya?',
          opsi: ['7', '14', '21', '0'],
          jawaban: 0,
          petunjuk: 'Neutron = Nomor Massa (A) - Nomor Atom (Z).',
          pembahasan: 'Jumlah neutron = A - Z = 14 - 7 = 7.'
        },
        {
          tanya: 'Konfigurasi elektron yang benar untuk atom dengan Z = 12 (Magnesium) adalah...',
          opsi: ['2 . 10', '2 . 8 . 2', '8 . 4', '2 . 6 . 4'],
          jawaban: 1,
          petunjuk: 'Isi kulit pertama maksimal 2, lalu kulit kedua maksimal 8.',
          pembahasan: '12 elektron tersusun menjadi 2 (kulit K), 8 (kulit L), dan sisa 2 di kulit M: 2 . 8 . 2.'
        },
        {
          tanya: 'Atom Klorin berkonfigurasi 2 . 8 . 7. Berapa elektron valensinya?',
          opsi: ['2', '8', '7', '17'],
          jawaban: 2,
          petunjuk: 'Elektron valensi adalah jumlah elektron di kulit paling luar.',
          pembahasan: 'Angka terakhir pada konfigurasi 2 . 8 . 7 adalah 7.'
        }
      ],
      rangkuman: [
        'Inti berisi proton (+) dan neutron (0); kulit berisi elektron (-).',
        'Atom netral: proton = elektron = Z; neutron = A - Z.',
        'Pengisian kulit: K max 2, L max 8; terluar disebut elektron valensi.'
      ]
    },

    // ------------------------------------------------------------------
    {
      id: 'ikatan-molekul',
      judul: 'Ikatan & Bentuk Molekul',
      ringkas: 'Memahami ikatan ion, ikatan kovalen, aturan oktet, dan bentuk molekul 3D.',
      materi: [
        {
          judul: 'Aturan Oktet dan Ikatan Ion',
          isi: 'Atom cenderung stabil jika kulit terluarnya terisi 8 elektron (oktet) atau 2 (duplet untuk H). Ikatan ion terjadi melalui serah-terima elektron antara logam dan nonlogam.',
          contoh: [
            'Na (melepas 1e) + Cl (menerima 1e) -> NaCl (garam dapur)'
          ]
        },
        {
          judul: 'Ikatan Kovalen & Struktur Lewis',
          isi: 'Ikatan kovalen terbentuk karena pemakaian bersama pasangan elektron antar atom nonlogam.',
          contoh: [
            'H : H membentuk molekul H2',
            'O = O pada oksigen memakai 2 pasang elektron (rangkap dua)'
          ],
          tips: 'Latih menggambar titik-titik elektron Lewis dengan pena warna berbeda!'
        },
        {
          judul: 'Bentuk Geometri Molekul 3D',
          isi: 'Pasangan elektron saling tolak-menolak sehingga membentuk sudut 3D: CO2 berbentuk lurus (linear), H2O bengkok (sudut ~104,5 derajat), dan CH4 berbentuk limas segi empat (tetrahedral).',
          contoh: [
            'CO2 (O - C - O): linear',
            'H2O (H - O - H): bengkok karena ada 2 pasang elektron bebas'
          ]
        }
      ],
      soal: [
        {
          tanya: 'Ikatan yang terbentuk akibat serah terima elektron antara logam dan nonlogam adalah...',
          opsi: ['Ikatan kovalen', 'Ikatan ion', 'Ikatan hidrogen', 'Ikatan logam'],
          jawaban: 1,
          petunjuk: 'Atom yang melepas jadi ion (+) dan yang menerima jadi ion (-).',
          pembahasan: 'Serah terima elektron menghasilkan ion positif dan negatif yang tarik-menarik membentuk ikatan ion.'
        },
        {
          tanya: 'Molekul CO2 dan O2 termasuk ikatan kovalen karena...',
          opsi: ['Ada transfer proton', 'Terjadi pemakaian bersama pasangan elektron', 'Melibatkan logam alkali', 'Tidak punya elektron'],
          jawaban: 1,
          petunjuk: 'C, O, dan H sama-sama unsur nonlogam.',
          pembahasan: 'Sesama atom nonlogam berikatan dengan memakai pasangan elektron secara bersama (kovalen).'
        },
        {
          tanya: 'Manakah bentuk molekul air (H2O) di ruang 3D?',
          opsi: ['Linear (lurus)', 'Bengkok (bentuk V)', 'Segitiga datar', 'Kubus'],
          jawaban: 1,
          petunjuk: 'Oksigen punya dua pasangan elektron bebas yang menekan ikatan H-O-H.',
          pembahasan: 'Tolakan dua pasangan elektron bebas pada atom O membuat molekul H2O berbentuk bengkok (V).'
        },
        {
          tanya: 'Agar mencapai kestabilan oktet, kulit terluar atom pada umumnya berjumlah...',
          opsi: ['2 elektron', '4 elektron', '6 elektron', '8 elektron'],
          jawaban: 3,
          petunjuk: 'Kata "okta" berarti delapan.',
          pembahasan: 'Aturan oktet menyatakan atom stabil dengan 8 elektron di kulit terluar.'
        }
      ],
      rangkuman: [
        'Ikatan ion = serah terima elektron; ikatan kovalen = pemakaian bersama elektron.',
        'Bentuk molekul 3D dipengaruhi tolakan elektron: CO2 linear, H2O bengkok, CH4 tetrahedral.'
      ]
    },

    // ------------------------------------------------------------------
    {
      id: 'persamaan-reaksi',
      judul: 'Persamaan Reaksi',
      ringkas: 'Menyetarakan koefisien reaksi agar jumlah atom kiri dan kanan sama.',
      materi: [
        {
          judul: 'Reaktan, Produk, dan Hukum Kekekalan Massa',
          isi: 'Zat di sebelah kiri panah disebut reaktan (pereaksi) dan di kanan disebut produk (hasil). Atom tidak diciptakan atau dimusnahkan, sehingga jumlah tiap jenis atom di kiri dan kanan harus sama.',
          contoh: [
            '2 H2 + O2 -> 2 H2O (4 atom H dan 2 atom O di kiri maupun kanan)'
          ]
        },
        {
          judul: 'Aturan Menyetarakan Reaksi',
          isi: 'Ubah angka KOEFISIEN di depan rumus molekul. Jangan pernah mengubah angka INDEKS (angka kecil di bawah huruf), karena akan mengubah jenis zatnya!',
          contoh: [
            'Salah: H2 + O2 -> H2O2 (mengubah air menjadi peroksida!)',
            'Benar: 2 H2 + O2 -> 2 H2O'
          ],
          tips: 'Tulis coretan hitungan atom C, H, O satu per satu di depan papan VR!'
        }
      ],
      soal: [
        {
          tanya: 'Dalam persamaan reaksi: a N2 + b H2 -> c NH3, nilai koefisien (a, b, c) yang setara adalah...',
          opsi: ['1, 2, 2', '1, 3, 2', '2, 3, 2', '1, 3, 1'],
          jawaban: 1,
          petunjuk: 'Pastikan ada 2 atom N dan 6 atom H di kedua sisi.',
          pembahasan: '1 N2 + 3 H2 -> 2 NH3 memiliki 2 N dan 6 H di kiri serta 2 N dan 6 H di kanan.'
        },
        {
          tanya: 'Saat menyetarakan persamaan reaksi, bagian yang TIDAK boleh diubah adalah...',
          opsi: ['Koefisien depan', 'Angka indeks molekul', 'Tanda panah', 'Wujud zat'],
          jawaban: 1,
          petunjuk: 'Mengubah angka kecil di dalam rumus akan mengganti identitas zat kimia.',
          pembahasan: 'Angka indeks menentukan rumus kimia zat sehingga tidak boleh diubah saat penyetaraan.'
        },
        {
          tanya: 'Agar CH4 + a O2 -> CO2 + b H2O setara, maka nilai a dan b adalah...',
          opsi: ['a = 1, b = 2', 'a = 2, b = 2', 'a = 2, b = 1', 'a = 3, b = 2'],
          jawaban: 1,
          petunjuk: 'Samakan H dulu (4 di kiri -> 2 H2O), baru hitung total atom O.',
          pembahasan: 'Di kanan ada 2 O (dari CO2) + 2 O (dari 2 H2O) = 4 O, sehingga butuh 2 O2 (a = 2, b = 2).'
        },
        {
          tanya: 'Zat-zat yang berada di sebelah KIRI tanda panah pada reaksi kimia disebut...',
          opsi: ['Produk', 'Reaktan', 'Katalis', 'Koefisien'],
          jawaban: 1,
          petunjuk: 'Zat yang bereaksi sebelum menjadi hasil reaksi.',
          pembahasan: 'Zat di sebelah kiri panah disebut reaktan (pereaksi), sedangkan di kanan disebut produk.'
        }
      ],
      rangkuman: [
        'Reaktan di kiri panah, produk di kanan panah.',
        'Setarakan dengan mengubah koefisien depan, bukan angka indeks.',
        'Jumlah setiap atom di sisi kiri dan kanan harus sama.'
      ]
    },

    // ------------------------------------------------------------------
    {
      id: 'konsep-mol',
      judul: 'Konsep Mol & Larutan',
      ringkas: 'Menghitung jumlah mol (n = m / Mr) dan kemolaran larutan (M = n / V).',
      materi: [
        {
          judul: 'Apa itu Mol?',
          isi: 'Mol adalah satuan jumlah zat dalam kimia (seperti lusin = 12, 1 mol = 6,02 x 10^23 partikel). Massa 1 mol zat dalam gram sama dengan massa molekul relatifnya (Mr).',
          contoh: [
            'Mr air (H2O) = 2(1) + 16 = 18 g/mol'
          ]
        },
        {
          judul: 'Menghitung Mol dari Massa (n = m / Mr)',
          isi: 'Untuk mencari jumlah mol (n), bagikan massa zat (m dalam gram) dengan Mr-nya: n = m / Mr.',
          contoh: [
            '36 gram air (Mr = 18) -> n = 36 / 18 = 2 mol',
            'Mencari massa: m = n x Mr'
          ],
          tips: 'Coret-coret Mr tiap atom penyusun molekul terlebih dahulu sebelum membagi!'
        },
        {
          judul: 'Konsentrasi Molaritas (M)',
          isi: 'Molaritas (M) menyatakan jumlah mol zat terlarut dalam tiap liter larutan: M = n / V (V dalam Liter).',
          contoh: [
            '1 mol gula dilarutkan dalam 0,5 L air -> M = 1 / 0,5 = 2 M'
          ]
        }
      ],
      soal: [
        {
          tanya: 'Diketahui Mr CO2 = 44. Berapa mol gas dalam 88 gram CO2?',
          opsi: ['0,5 mol', '2 mol', '4 mol', '44 mol'],
          jawaban: 1,
          petunjuk: 'Gunakan rumus n = m / Mr.',
          pembahasan: 'n = m / Mr = 88 / 44 = 2 mol.'
        },
        {
          tanya: 'Berapa massa 3 mol NaOH jika diketahui Mr NaOH = 40 g/mol?',
          opsi: ['13,3 gram', '37 gram', '43 gram', '120 gram'],
          jawaban: 3,
          petunjuk: 'Gunakan m = n x Mr.',
          pembahasan: 'm = n x Mr = 3 x 40 = 120 gram.'
        },
        {
          tanya: 'Sebanyak 2 mol garam dilarutkan hingga volume larutan menjadi 4 liter. Molaritasnya adalah...',
          opsi: ['0,5 M', '2 M', '6 M', '8 M'],
          jawaban: 0,
          petunjuk: 'Molaritas M = n / V.',
          pembahasan: 'M = n / V = 2 / 4 = 0,5 M.'
        },
        {
          tanya: 'Jika Ar H = 1 dan Ar O = 16, maka massa molekul relatif (Mr) air H2O adalah...',
          opsi: ['17', '18', '32', '34'],
          jawaban: 1,
          petunjuk: 'Ada 2 atom H dan 1 atom O.',
          pembahasan: 'Mr H2O = (2 x 1) + 16 = 18.'
        }
      ],
      rangkuman: [
        'Hubungan mol dan massa: n = m / Mr.',
        'Mr dihitung dari jumlah Ar semua atom di dalam molekul.',
        'Molaritas larutan: M = n / V (Liter).'
      ]
    },

    // ------------------------------------------------------------------
    {
      id: 'asam-basa-ph',
      judul: 'Asam, Basa & Skala pH',
      ringkas: 'Mengenali sifat larutan lewat skala pH 0-14, lakmus, dan reaksi netralisasi.',
      materi: [
        {
          judul: 'Skala pH (0 sampai 14)',
          isi: 'Skala pH mengukur tingkat keasaman larutan. pH < 7 bersifat ASAM (contoh: cuka, jeruk), pH = 7 NETRAL (air murni), dan pH > 7 bersifat BASA (contoh: sabun, soda kue).',
          contoh: [
            'pH 2 -> asam kuat',
            'pH 7 -> netral',
            'pH 12 -> basa kuat'
          ]
        },
        {
          judul: 'Indikator Kertas Lakmus',
          isi: 'Kertas lakmus berubah warna sesuai sifat larutan: larutan asam memerahkan lakmus biru, sedangkan larutan basa membirukan lakmus merah.',
          contoh: [
            'Cuka diteteskan ke lakmus biru -> berubah menjadi MERAH',
            'Air sabun diteteskan ke lakmus merah -> berubah menjadi BIRU'
          ]
        },
        {
          judul: 'Reaksi Penetralan',
          isi: 'Asam bereaksi dengan basa menghasilkan garam dan air, membuat pH mendekati netral (7). Contohnya obat maag (basa) menetralkan asam lambung berlebih.',
          contoh: [
            'HCl (asam) + NaOH (basa) -> NaCl (garam) + H2O (air)'
          ]
        }
      ],
      soal: [
        {
          tanya: 'Suatu larutan memiliki nilai pH = 3. Larutan tersebut bersifat...',
          opsi: ['Asam', 'Netral', 'Basa', 'Garam'],
          jawaban: 0,
          petunjuk: 'Perhatikan apakah pH kurang dari 7, sama dengan 7, atau lebih dari 7.',
          pembahasan: 'Larutan dengan pH kurang dari 7 (pH < 7) bersifat asam.'
        },
        {
          tanya: 'Air sabun dicelupi kertas lakmus merah dan biru. Warna keduanya menjadi...',
          opsi: ['Keduanya merah', 'Keduanya biru', 'Tidak berubah', 'Ungu'],
          jawaban: 1,
          petunjuk: 'Sabun bersifat basa; ingat "Basa membirukan lakmus".',
          pembahasan: 'Larutan basa mengubah lakmus merah menjadi biru dan mempertahankan lakmus biru tetap biru.'
        },
        {
          tanya: 'Hasil utama dari reaksi penetralan antara asam dan basa adalah...',
          opsi: ['Gas oksigen', 'Garam dan air', 'Logam murni', 'Asam lebih kuat'],
          jawaban: 1,
          petunjuk: 'Asam + Basa -> ... + Air.',
          pembahasan: 'Reaksi penetralan asam dan basa selalu menghasilkan garam dan air.'
        },
        {
          tanya: 'Manakah nilai pH yang menunjukkan sifat basa paling kuat di antara pilihan berikut?',
          opsi: ['pH 1', 'pH 6', 'pH 7', 'pH 13'],
          jawaban: 3,
          petunjuk: 'Semakin tinggi pH di atas 7, sifat basanya semakin kuat.',
          pembahasan: 'pH 13 paling jauh di atas angka 7 sehingga merupakan basa paling kuat.'
        }
      ],
      rangkuman: [
        'pH < 7 = Asam (merahkan lakmus), pH = 7 = Netral, pH > 7 = Basa (birukan lakmus).',
        'Reaksi penetralan: Asam + Basa -> Garam + Air.'
      ]
    }
  ]
});
