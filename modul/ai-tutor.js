/*
 * AI Tutor Offline (Cerdas Tanpa API Key) untuk Da Edukesion XR
 * - Evaluator ekspresi matematika aman (tanpa eval) mendukung kata kunci bahasa Indonesia
 * - Indeks otomatis seluruh materi Matematika, Fisika Dasar, dan Kimia Dasar
 * - Basis tanya-jawab geometri 3D & panduan kontrol VR/Laptop
 */
(function () {
  'use strict';

  const STOPWORDS = new Set([
    'apa', 'itu', 'yang', 'yg', 'adalah', 'bagaimana', 'gimana', 'cara', 'berapa',
    'tolong', 'jelaskan', 'sebutkan', 'hitung', 'hasil', 'dari', 'dan', 'atau',
    'untuk', 'pada', 'dalam', 'ke', 'di', 'siapa', 'mengapa', 'kenapa', 'dong',
    'sih', 'ya', 'yah', 'kah', 'nya', 'bisa', 'tentang', 'mengenai', 'contoh',
    'rumus', 'pengertian', 'arti', 'maksud', 'suatu', 'jika', 'bila', 'dengan'
  ]);

  const SYNONYMS = {
    tambah: ['penjumlahan', 'jumlah', 'dijumlah'],
    kurang: ['pengurangan', 'selisih', 'dikurang'],
    kali: ['perkalian', 'dikalikan'],
    bagi: ['pembagian', 'dibagi'],
    pecah: ['pecahan', 'pembilang', 'penyebut'],
    gaya: ['newton', 'resultan', 'dorong', 'tarik'],
    gerak: ['kelajuan', 'kecepatan', 'glb', 'perpindahan', 'jarak'],
    energi: ['usaha', 'kinetik', 'potensial', 'joule'],
    gelombang: ['bunyi', 'frekuensi', 'periode', 'lambda', 'puncak', 'lembah'],
    listrik: ['arus', 'tegangan', 'hambatan', 'ohm', 'seri', 'paralel', 'daya', 'watt'],
    atom: ['proton', 'neutron', 'elektron', 'massa', 'valensi', 'konfigurasi'],
    molekul: ['ikatan', 'ion', 'kovalen', 'oktet', 'lewis', 'h2o', 'co2'],
    reaksi: ['setara', 'penyetaraan', 'koefisien', 'reaktan', 'produk'],
    mol: ['molaritas', 'massa', 'mr', 'larutan'],
    asam: ['basa', 'ph', 'lakmus', 'netralisasi', 'penetralan']
  };

  const CURATED_KB = [
    {
      keys: ['vektor normal', 'tegak lurus', 'bidang datar'],
      boost: 3,
      ans: 'Vektor normal adalah vektor yang arahnya tegak lurus (90 derajat) terhadap suatu garis atau bidang datar.'
    },
    {
      keys: ['halo', 'hai', 'hello', 'hi', 'selamat pagi', 'selamat siang', 'selamat malam', 'apa kabar'],
      boost: 4,
      ans: 'Halo! Saya AI Tutor offline. Kamu bisa tanya materi Matematika, Fisika, Kimia, hitung angka, atau cara memakai aplikasi XR ini.'
    },
    {
      keys: ['siapa kamu', 'kamu siapa', 'kamu bisa apa', 'ai ini bisa apa', 'fitur ai'],
      boost: 4,
      ans: 'Saya AI Tutor lokal di Da Edukesion XR (Platform Belajar XR). Saya siap menjawab materi Matematika, Fisika, Kimia, serta menghitung soal matematika cepat.'
    },
    {
      keys: ['terima kasih', 'makasih', 'thanks', 'thank you'],
      boost: 4,
      ans: 'Sama-sama! Semangat belajarnya. Coba juga modul kuis atau plotter grafik 3D ya.'
    },
    {
      keys: ['menggambar', 'cara gambar', 'coret', 'sketsa', 'spasi', 'trigger', 'grip', 'hapus coretan', 'di vr'],
      boost: 4,
      ans: 'Untuk menggambar 3D: tahan Spasi sambil gerakkan mouse di laptop, atau tahan Trigger/Grip kanan di ruang kosong saat mode VR. Tekan A atau B untuk menghapus coretan.'
    },
    {
      keys: ['warna', 'tebal', 'ketebalan', 'tinta', 'pena', 'spidol'],
      boost: 3,
      ans: 'Warna dan ketebalan tinta pena bisa diatur melalui panel Pengaturan Pena di sisi kiri Beranda atau lewat baris Tinta di sudut kiri atas layar.'
    },
    {
      keys: ['grafik 3d', 'grafik 2d', 'grafik', 'plotter', 'akuarium', 'kurva', 'wave', 'implisit'],
      boost: 5,
      ans: 'Buka tab Grafik 2D/3D untuk menggambar kurva seperti y = x^2, implisit x^2 + y^2 = 4, atau permukaan 3D seperti y = sin(x) * cos(z).'
    },
    {
      keys: ['jalan', 'navigasi', 'wasd', 'joystick', 'thumbstick', 'pindah'],
      boost: 2,
      ans: 'Untuk berpindah posisi, gunakan tombol W, A, S, D di laptop atau gerakkan joystick thumbstick pada controller VR.'
    }
  ];

  // ------------------------------------------------------------------
  // Evaluator Matematika Aman (Recursive Descent, tanpa eval)
  // ------------------------------------------------------------------
  const MATH_FUNCS = {
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    sqrt: Math.sqrt,
    akar: Math.sqrt,
    abs: Math.abs,
    log: Math.log10 || ((x) => Math.log(x) / Math.LN10),
    ln: Math.log
  };

  function evalMathExpression(raw) {
    let s = String(raw || '').toLowerCase();
    s = s
      .replace(/,/g, '.')
      .replace(/×/g, '*')
      .replace(/÷/g, ':')
      .replace(/\bditambah\b|\btambah\b/g, '+')
      .replace(/\bdikurangi?\b|\bkurang\b/g, '-')
      .replace(/\bdikali(kan)?\b|\bkali\b/g, '*')
      .replace(/\bdibagi\b|\bbagi\b/g, '/')
      .replace(/\bpangkat\b/g, '^')
      .replace(/\bakar\s+(?:dari\s+)?(\d+(?:\.\d+)?)/g, 'sqrt($1)');

    // Ekstrak kandidat ekspresi matematika murni (misal dari "berapa hasil 12 * 4 + 5?")
    const cleaned = s.replace(/[^0-9a-z+\-*/^().\s:]/g, ' ').replace(/:/g, '/');
    const exprMatch = cleaned.match(/(?:sqrt|akar|sin|cos|tan|abs|log|ln|\(|\d)[\d\s+\-*/^().a-z]*(?:\d|\))/);
    if (!exprMatch) return null;
    const expr = exprMatch[0].trim();
    if (!/[\d]/.test(expr)) return null;
    // Pastikan memang operasi hitung atau fungsi (bukan sekadar angka tunggal di kalimat biasa)
    if (!/[+\-*/^]|\b(sqrt|akar|sin|cos|tan|abs|log|ln)\b/.test(expr)) return null;

    const tokens = [];
    let i = 0;
    while (i < expr.length) {
      const ch = expr[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/[0-9.]/.test(ch)) {
        let num = ch;
        i++;
        while (i < expr.length && /[0-9.]/.test(expr[i])) num += expr[i++];
        const val = parseFloat(num);
        if (!Number.isFinite(val)) return null;
        tokens.push({ type: 'num', val });
        continue;
      }
      if (/[a-z]/.test(ch)) {
        let id = ch;
        i++;
        while (i < expr.length && /[a-z]/.test(expr[i])) id += expr[i++];
        if (id === 'x') tokens.push({ type: 'op', val: '*' });
        else if (id === 'pi') tokens.push({ type: 'num', val: Math.PI });
        else if (id === 'e') tokens.push({ type: 'num', val: Math.E });
        else if (MATH_FUNCS[id]) tokens.push({ type: 'fn', val: id });
        else return null;
        continue;
      }
      if ('+-*/^()'.indexOf(ch) !== -1) {
        tokens.push({ type: 'op', val: ch });
        i++;
        continue;
      }
      return null;
    }

    let pos = 0;
    const peek = () => tokens[pos];
    const eat = () => tokens[pos++];

    function parseExpr() {
      let left = parseTerm();
      while (peek() && peek().type === 'op' && (peek().val === '+' || peek().val === '-')) {
        const op = eat().val;
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }
    function parseTerm() {
      let left = parsePower();
      while (peek() && peek().type === 'op' && (peek().val === '*' || peek().val === '/')) {
        const op = eat().val;
        const right = parsePower();
        left = op === '*' ? left * right : left / right;
      }
      return left;
    }
    function parsePower() {
      let base = parseUnary();
      if (peek() && peek().type === 'op' && peek().val === '^') {
        eat();
        base = Math.pow(base, parsePower());
      }
      return base;
    }
    function parseUnary() {
      if (peek() && peek().type === 'op' && (peek().val === '+' || peek().val === '-')) {
        const op = eat().val;
        const val = parseUnary();
        return op === '-' ? -val : val;
      }
      return parsePrimary();
    }
    function parsePrimary() {
      const t = peek();
      if (!t) throw new Error('EOF');
      if (t.type === 'num') { eat(); return t.val; }
      if (t.type === 'fn') {
        eat();
        if (!peek() || peek().val !== '(') throw new Error('Paren');
        eat();
        const arg = parseExpr();
        if (!peek() || peek().val !== ')') throw new Error('ParenClose');
        eat();
        return MATH_FUNCS[t.val](arg);
      }
      if (t.type === 'op' && t.val === '(') {
        eat();
        const v = parseExpr();
        if (!peek() || peek().val !== ')') throw new Error('ParenClose');
        eat();
        return v;
      }
      throw new Error('Unexpected');
    }

    try {
      const result = parseExpr();
      if (pos !== tokens.length || !Number.isFinite(result)) return null;
      const rounded = Math.abs(result - Math.round(result)) < 1e-9
        ? Math.round(result)
        : Number(result.toFixed(4));
      return { expr: expr.replace(/\s+/g, ' '), result: rounded };
    } catch (e) {
      return null;
    }
  }

  // ------------------------------------------------------------------
  // Pengindeks Pengetahuan Modul Pembelajaran
  // ------------------------------------------------------------------
  function tokenize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 2 && !STOPWORDS.has(w));
  }

  function expandTokens(tokens) {
    const out = new Set(tokens);
    tokens.forEach((t) => {
      Object.keys(SYNONYMS).forEach((k) => {
        if (t === k || SYNONYMS[k].some((s) => t.indexOf(s) !== -1 || s.indexOf(t) !== -1)) {
          out.add(k);
          SYNONYMS[k].forEach((s) => out.add(s));
        }
      });
    });
    return Array.from(out);
  }

  let indexedEntries = null;
  function buildIndex() {
    if (indexedEntries) return indexedEntries;
    indexedEntries = [];
    const mods = window.MODUL_PEMBELAJARAN || [];
    mods.forEach((m) => {
      m.bab.forEach((b, bi) => {
        const babTag = m.nama + ' (Bab ' + (bi + 1) + ': ' + b.judul + ')';
        (b.materi || []).forEach((sec) => {
          const text = sec.isi + (sec.contoh && sec.contoh.length ? ' Contoh: ' + sec.contoh[0] : '');
          indexedEntries.push({
            title: (sec.judul + ' ' + b.judul + ' ' + m.nama).toLowerCase(),
            body: (sec.isi + ' ' + (sec.contoh || []).join(' ') + ' ' + (sec.tips || '')).toLowerCase(),
            reply: '[' + babTag + '] ' + text
          });
        });
        if (b.rangkuman && b.rangkuman.length) {
          indexedEntries.push({
            title: (b.judul + ' ' + b.ringkas + ' ' + m.nama).toLowerCase(),
            body: b.rangkuman.join(' ').toLowerCase(),
            reply: '[' + babTag + '] ' + b.ringkas + ' ' + b.rangkuman.slice(0, 2).join(' ')
          });
        }
      });
    });
    return indexedEntries;
  }

  function reply(question) {
    const q = String(question || '').trim();
    if (!q) return 'Silakan ketik atau ucapkan pertanyaan terlebih dahulu.';

    const low = q.toLowerCase();

    // 1. Cek apakah pertanyaan meminta perhitungan matematika langsung
    const mathRes = evalMathExpression(q);
    if (mathRes) {
      return 'Hasil dari ' + mathRes.expr + ' adalah ' + mathRes.result + '.';
    }

    // 2. Cek kecocokan frasa langsung di basis kurasi (salam, vektor normal, panduan VR)
    let bestCurated = null;
    let bestCuratedScore = 0;
    CURATED_KB.forEach((item) => {
      let score = 0;
      item.keys.forEach((k) => {
        if (low.indexOf(k) !== -1) score += (k.indexOf(' ') !== -1 ? 4 : 2) * (item.boost || 1);
      });
      if (score > bestCuratedScore) {
        bestCuratedScore = score;
        bestCurated = item.ans;
      }
    });

    // 3. Cari kecocokan terbaik di seluruh modul Matematika, Fisika, & Kimia
    const rawTokens = tokenize(q);
    const tokens = expandTokens(rawTokens);
    const entries = buildIndex();
    let bestEntry = null;
    let bestEntryScore = 0;

    if (tokens.length) {
      entries.forEach((ent) => {
        let score = 0;
        rawTokens.forEach((t) => {
          if (ent.title.indexOf(t) !== -1) score += 5;
          if (ent.body.indexOf(t) !== -1) score += 2.5;
        });
        tokens.forEach((t) => {
          if (ent.title.indexOf(t) !== -1) score += 2;
          else if (ent.body.indexOf(t) !== -1) score += 1;
        });
        if (score > bestEntryScore) {
          bestEntryScore = score;
          bestEntry = ent.reply;
        }
      });
    }

    if (bestCurated && bestCuratedScore >= bestEntryScore && bestCuratedScore >= 4) {
      return bestCurated;
    }
    if (bestEntry && bestEntryScore >= 4) {
      return bestEntry;
    }
    if (bestCurated && bestCuratedScore >= 2) {
      return bestCurated;
    }

    return 'Maaf, pertanyaan itu belum ada di materi saya. Coba tanya soal Matematika, Fisika, Kimia, hitung angka (misal: 25 * 4), atau panduan tombol VR.';
  }

  window.AITutor = { reply, evalMathExpression };
})();
