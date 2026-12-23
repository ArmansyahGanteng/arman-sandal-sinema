// TERAS ARMAN — Gaya LIDI GENDUT (tokoh lidi 3D badan kurus jangkung)
// Cerita komedi malam: Arman yang mengantuk salah mengira sandal jepit Swallow bapaknya sebagai roti tawar.
(() => {
const A = SINEMA.alat, PU = SINEMA.pustaka, R = PU.rakit;
const LANGIT = 'malamHangat';
const sstep = (a, b, t) => A.halus(t, a, b), lerp = A.lerp;
const DUR = 38.2;

// Cadangan waktu kata (akan diganti otomatis oleh kata.json proyek saat dirakit)
const KATA_CADANGAN = [
  ['Jangan', 0.4, 0.69], ['pernah', 0.74, 1.03], ['memasukkan', 1.08, 1.5], ['sandal', 1.55, 1.85],
  ['ke', 1.9, 2.08], ['dalam', 2.13, 2.4], ['mulut', 2.45, 2.72], ['saat', 2.77, 3.01],
  ['sedang', 3.06, 3.35], ['mengantuk.', 3.4, 3.85],
  ['Contohnya,', 4.51, 4.89], ['pada', 5.1, 5.34], ['seorang', 5.39, 5.7], ['pemuda', 5.75, 6.04],
  ['bernama', 6.09, 6.45], ['Arman.', 6.5, 6.76],
  ['Suatu', 7.27, 7.53], ['malam,', 7.58, 7.84], ['Arman', 8.08, 8.34], ['merasa', 8.39, 8.71],
  ['sangat', 8.76, 9.05], ['mengantuk', 9.1, 9.52], ['setelah', 9.57, 9.9], ['pulang', 9.95, 10.25],
  ['bekerja.', 10.3, 10.65],
  ['Karena', 11.06, 11.35], ['terlalu', 11.4, 11.73], ['lelah,', 11.78, 12.06], ['ia', 12.26, 12.44],
  ['tidak', 12.5, 12.76], ['sengaja', 12.81, 13.14], ['mengambil', 13.19, 13.57], ['sandal', 13.62, 13.91],
  ['jepitnya', 13.96, 14.34], ['dan', 14.39, 14.6], ['memasukkannya', 14.65, 15.17], ['ke', 15.22, 15.4],
  ['dalam', 15.45, 15.72], ['mulut.', 15.77, 16.05],
  ['Awalnya', 16.49, 16.81], ['Arman', 16.86, 17.12], ['mengira', 17.17, 17.5], ['itu', 17.55, 17.75],
  ['adalah', 17.8, 18.09], ['roti', 18.15, 18.38], ['tawar.', 18.43, 18.75],
  ['Namun,', 19.45, 19.71], ['setelah', 19.95, 20.26], ['dikunyah', 20.32, 20.67], ['sebanyak', 20.72, 21.07],
  ['tiga', 21.12, 21.35], ['kali,', 21.4, 21.66], ['ia', 21.9, 22.08], ['menyadari', 22.13, 22.52],
  ['bahwa', 22.57, 22.84], ['yang', 22.89, 23.12], ['sedang', 23.17, 23.46], ['ia', 23.51, 23.69],
  ['makan', 23.74, 24.02], ['adalah', 24.07, 24.36], ['sandal', 24.41, 24.67], ['Swallow', 24.72, 25.03],
  ['milik', 25.08, 25.36], ['bapaknya.', 25.41, 25.75],
  ['Lebih', 26.26, 26.52], ['parahnya', 26.57, 26.95], ['lagi,', 27.0, 27.25], ['sandal', 27.5, 27.79],
  ['tersebut', 27.84, 28.2], ['masih', 28.25, 28.53], ['memiliki', 28.58, 28.95], ['kenangan', 29.0, 29.37],
  ['bersama', 29.42, 29.64], ['tanah', 29.69, 29.95], ['becek.', 30.0, 30.35],
  ['Sejak', 31.01, 31.27], ['kejadian', 31.32, 31.69], ['itu,', 31.74, 31.95], ['Arman', 32.17, 32.43],
  ['tidak', 32.49, 32.74], ['pernah', 32.79, 33.08], ['mengantuk', 33.13, 33.54], ['lagi.', 33.59, 33.86],
  ['Karena', 34.31, 34.6], ['sekarang', 34.65, 35.02], ['dia', 35.07, 35.28], ['sudah', 35.33, 35.58],
  ['menjadi', 35.63, 35.95], ['sandal.', 36.01, 36.3],
];

const KATA = SINEMA.kata(KATA_CADANGAN);
const T = {
  awal: 0,
  contoh: 4.45,
  jalan: 7.2,
  ambil: 10.95,
  roti: 16.4,
  kunyah: 19.35,
  tiga: 21.1,
  sadar: 22.2,
  swallow: 24.6,
  becek: 26.15,
  sejak: 30.9,
  jadiSandal: 34.2,
  akhir: DUR,
};

// Warna tetap Arman
const W = {
  hijau: '#5A6B3A',
  cokelat: '#8B5E3C',
  krem: '#E9DCC9',
  emas: '#D9AE3B',
  biruSwallow: '#2E6BB5',
  lumpur: '#4E341E',
};

// Pembuat benda khusus naskah dengan PU.kit(M)
function buatRaketNyamuk(M, K) {
  const g = new THREE.Group();
  // Gagang
  K.silinder(0.022, 0.026, 0.24, W.hijau, [0, 0.12, 0], g);
  // Grip krem
  K.silinder(0.027, 0.028, 0.1, W.krem, [0, 0.11, 0], g);
  // Tombol merah kecil
  K.kotak(0.018, 0.032, 0.018, '#c83e32', [0, 0.16, 0.024], g);
  // Leher
  K.silinder(0.016, 0.019, 0.09, W.cokelat, [0, 0.27, 0], g);
  // Bingkai kepala raket (oval dari torus)
  const frameGeo = new THREE.TorusGeometry(0.115, 0.013, 10, 28);
  const frame = new THREE.Mesh(frameGeo, K.polos(W.hijau));
  frame.scale.set(0.86, 1.18, 1);
  frame.position.set(0, 0.44, 0);
  frame.castShadow = true;
  g.add(frame);
  // Kisi kawat dalam raket
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.023;
    const h = 0.23 * Math.sqrt(Math.max(0.1, 1 - (x / 0.1) ** 2));
    K.silinder(0.0022, 0.0022, h, '#d7dbe0', [x, 0.44, 0], g);
  }
  for (let j = -4; j <= 4; j++) {
    const y = 0.44 + j * 0.026;
    const w = 0.18 * Math.sqrt(Math.max(0.1, 1 - ((y - 0.44) / 0.13) ** 2));
    const kawat = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, w, 6), K.polos('#d7dbe0'));
    kawat.rotation.z = Math.PI / 2;
    kawat.position.set(0, y, 0);
    g.add(kawat);
  }
  return g;
}

function buatSandalSwallow(M, K, opsi = {}) {
  const { skala = 1, becek = true, sisi = 1 } = opsi;
  const g = new THREE.Group();
  // Sol karet bentuk sandal jepit (ekstrusi oval memanjang)
  const sh = new THREE.Shape();
  sh.moveTo(-0.046, -0.14);
  sh.quadraticCurveTo(-0.056, -0.02, -0.064, 0.07);
  sh.quadraticCurveTo(-0.062, 0.148, 0, 0.155);
  sh.quadraticCurveTo(0.062, 0.148, 0.064, 0.07);
  sh.quadraticCurveTo(0.056, -0.02, 0.046, -0.14);
  sh.quadraticCurveTo(0, -0.16, -0.046, -0.14);
  const solGeo = new THREE.ExtrudeGeometry(sh, { depth: 0.024, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2 });
  solGeo.rotateX(-Math.PI / 2);
  const sol = new THREE.Mesh(solGeo, K.polos(W.krem));
  sol.position.y = 0.004;
  sol.castShadow = true;
  sol.receiveShadow = true;
  g.add(sol);
  // Lapisan biru tipis di bawah (ciri khas sandal jepit klasik)
  const bawahGeo = new THREE.ExtrudeGeometry(sh, { depth: 0.008, bevelEnabled: false });
  bawahGeo.rotateX(-Math.PI / 2);
  const bawah = new THREE.Mesh(bawahGeo, K.polos(W.biruSwallow));
  bawah.position.y = 0.0;
  g.add(bawah);
  // Tali jepit Y biru
  const taliKiri = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.028, -0.095),
    new THREE.Vector3(-0.028, 0.058, -0.04),
    new THREE.Vector3(-0.05, 0.028, 0.03),
  ]);
  const taliKanan = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.028, -0.095),
    new THREE.Vector3(0.028, 0.058, -0.04),
    new THREE.Vector3(0.05, 0.028, 0.03),
  ]);
  for (const kurva of [taliKiri, taliKanan]) {
    const m = new THREE.Mesh(new THREE.TubeGeometry(kurva, 12, 0.011, 8, false), K.polos(W.biruSwallow));
    m.castShadow = true;
    g.add(m);
  }
  // Cetak tulisan "SWALLOW"
  const plat = K.papanTeks('SWALLOW', { lebar: 0.095, tinggi: 0.026, latar: '#2E6BB5', warna: '#E9DCC9', pos: [0, 0.033, 0.07], induk: g });
  plat.rotation.x = -Math.PI / 2;
  // Bercak tanah becek
  if (becek) {
    const titik = [[-0.02, 0.034, -0.02, 0.022], [0.028, 0.034, -0.07, 0.018], [-0.03, 0.034, 0.045, 0.016], [0.01, 0.034, -0.11, 0.02], [0.03, 0.034, 0.01, 0.012]];
    for (const [x, y, z, r] of titik) {
      const noda = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), K.polos(W.lumpur));
      noda.scale.set(1.2, 0.25, 0.95);
      noda.position.set(x * sisi, y, z);
      g.add(noda);
    }
  }
  g.scale.setScalar(skala);
  return g;
}

function buatRotiTawar(M, K) {
  const g = new THREE.Group();
  // Kerak cokelat
  K.kotak(0.26, 0.26, 0.052, '#a87441', [0, 0, 0], g);
  // Puncak roti melengkung
  const atas = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.052, 16), K.polos('#a87441'));
  atas.rotation.x = Math.PI / 2;
  atas.scale.set(1.06, 0.52, 1);
  atas.position.set(0, 0.11, 0);
  g.add(atas);
  // Isi krem lembut
  K.kotak(0.22, 0.22, 0.058, '#f0e2c6', [0, -0.005, 0], g);
  return g;
}

function buatArmanJadiSandal(M, K) {
  // Punchline: Arman berubah menjadi sandal jepit raksasa deadpan dengan ciri lengkapnya
  const g = new THREE.Group();
  const s = buatSandalSwallow(M, K, { skala: 4.1, becek: true });
  // Ubah warna sol agar senada dengan identitas Arman (#5A6B3A, #8B5E3C, #E9DCC9)
  s.children[0].material = K.polos(W.hijau);
  s.children[1].material = K.polos(W.cokelat);
  s.rotation.x = Math.PI / 2 - 0.18;
  s.position.set(0, 0.62, 0);
  g.add(s);

  // Mata melotot deadpan
  for (const sx of [-0.075, 0.075]) {
    K.bola(0.052, '#ffffff', [sx, 0.88, 0.16], g);
    K.bola(0.02, '#141418', [sx, 0.88, 0.205], g);
  }
  // Alis datar
  for (const sx of [-0.075, 0.075]) {
    K.kotak(0.095, 0.018, 0.015, '#141418', [sx, 0.955, 0.185], g);
  }
  // Plester di "hidung"
  K.kotak(0.085, 0.028, 0.014, W.krem, [0, 0.81, 0.188], g);
  // Tahi lalat di pipi kanan
  K.bola(0.014, '#241812', [0.115, 0.77, 0.178], g);
  // Gigi kelinci
  for (const sx of [-0.018, 0.018]) {
    K.kotak(0.032, 0.042, 0.012, '#f7f5f0', [sx, 0.70, 0.182], g);
  }
  // Mahkota kecil miring di puncak
  const mahkota = new THREE.Group();
  K.silinder(0.085, 0.095, 0.06, W.emas, [0, 0.03, 0], mahkota);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const p = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.055, 4), K.polos(W.emas));
    p.position.set(Math.cos(a) * 0.078, 0.082, Math.sin(a) * 0.078);
    mahkota.add(p);
  }
  mahkota.position.set(0.08, 1.24, 0.03);
  mahkota.rotation.z = -0.34;
  g.add(mahkota);
  return g;
}

function pasangCiriArman(tokoh, K) {
  const kep = tokoh.userData.titik && tokoh.userData.titik.kepala;
  if (!kep) return;
  // Gigi kelinci kecil di depan bawah wajah
  const gigiGrup = new THREE.Group();
  for (const sx of [-0.014, 0.014]) {
    const gigi = K.kotak(0.024, 0.034, 0.012, '#f8f6f0', [sx, 0, 0], gigiGrup);
    gigi.castShadow = false;
  }
  gigiGrup.position.set(0, -0.078, 0.215);
  kep.add(gigiGrup);

  // Plester krem di hidung
  const plester = K.kotak(0.092, 0.028, 0.014, W.krem, [0, -0.012, 0.224], kep);
  plester.rotation.z = -0.08;
  plester.castShadow = false;

  // Masker medis di dagu (tidak menutup mulut/gigi kelinci)
  const masker = K.kotak(0.16, 0.068, 0.028, '#cfe4ea', [0, -0.155, 0.175], kep);
  masker.rotation.x = 0.28;
  masker.castShadow = false;

  // Mahkota kecil miring di atas kepala
  const mahkota = new THREE.Group();
  K.silinder(0.072, 0.082, 0.052, W.emas, [0, 0.026, 0], mahkota);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const p = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.05, 4), K.polos(W.emas));
    p.position.set(Math.cos(a) * 0.068, 0.072, Math.sin(a) * 0.068);
    mahkota.add(p);
  }
  mahkota.position.set(0.065, 0.225, 0.02);
  mahkota.rotation.z = -0.32;
  kep.add(mahkota);
}

let rumah, arman, sandalTangan, sandalLantai1, sandalLantai2, raketArman, raketSandar;
let rotiIlusi, papanPeringatan, armanSandal, debuTeras, lampuTeras;

const K_POS = [
  // Shot 1 (0–4.45): Hook peringatan — close-up Arman pegang sandal dekat mulut
  { mulai: 0.0, sampai: T.contoh, dari: [0.55, 1.56, 2.35], ke: [0.38, 1.52, 1.98], target: [0.05, 1.38, -1.6], fov: 38 },
  // Shot 2 (4.45–10.95): Luas — Arman pulang kerja jalan ke teras rumah malam hari
  { mulai: T.contoh, sampai: T.ambil, dari: [2.8, 1.65, 6.2], ke: [1.3, 1.48, 3.8], target: [0.0, 1.15, -1.8], fov: 42 },
  // Shot 3 (10.95–16.4): Sedang 3/4 — Arman mengambil sandal bapak di lantai teras & mengangkatnya ke mulut
  { mulai: T.ambil, sampai: T.roti, dari: [-1.45, 1.15, 1.2], ke: [-0.95, 1.35, 0.9], target: [0.15, 0.95, -1.65], fov: 40 },
  // Shot 4 (16.4–19.35): Close-up ilusi roti tawar
  { mulai: T.roti, sampai: T.kunyah, dari: [0.42, 1.52, 0.65], ke: [0.32, 1.52, 0.42], target: [0.0, 1.44, -1.6], fov: 34 },
  // Shot 5 (19.35–26.15): Dramatis — kunyah 3× & sadar sandal Swallow bapaknya
  { mulai: T.kunyah, sampai: T.becek, dari: [-0.5, 1.56, 0.65], ke: [-0.28, 1.52, 0.35], target: [0.0, 1.42, -1.6], fov: 35 },
  // Shot 6 (26.15–30.9): Close-up sandal Swallow kotor tanah becek + Arman jijik di belakang
  { mulai: T.becek, sampai: T.sejak, dari: [0.38, 1.36, -0.35], ke: [0.22, 1.33, -0.55], target: [0.05, 1.28, -1.25], fov: 34 },
  // Shot 7 (30.9–34.2): Arman melotot tidak pernah mengantuk lagi
  { mulai: T.sejak, sampai: T.jadiSandal, dari: [0.65, 1.58, 1.4], ke: [0.48, 1.56, 1.05], target: [0.0, 1.44, -1.6], fov: 36 },
  // Shot 8 (34.2–38.2): Punchline — Arman sudah menjadi sandal di depan pintu!
  { mulai: T.jadiSandal, sampai: T.akhir, dari: [0.55, 0.85, 0.85], ke: [0.95, 1.05, 1.55], target: [0.0, 0.62, -1.75], fov: 38 },
];

function bangun(M) {
  const K = PU.kit(M);
  SINEMA.pakaiLangit(M, LANGIT, { azimut: 40, tinggi: 28, pusat: [0, 0, -1], ukuran: 12 });
  R.gaya(M, { zaman: 'kini', malam: true });

  // Lingkungan malam kampung yang hangat & terbaca
  R.tanah(M, { jenis: 'rumput', lebar: 80, dalam: 80 });
  R.jalan(M, { jenis: 'paving', panjang: 40, lebar: 2.2, pos: [0, 0.005, 3.8] });

  // Rumah kampung & teras tempat kejadian
  rumah = R.bangunan(M, {
    gaya: 'kampung', zaman: 'kini', malam: true, pos: [0, 0, -5.2],
    warna: '#d8cbb8', warnaKusen: '#5c402c', nomor: '14',
    teras: { dalam: 2.2, lebar: 0.92, tiang: 2, jenisTiang: 'kotak' },
  });

  // Lantai teras beton hangat agar sepatu/sandal jelas terlihat
  K.kotak(6.2, 0.06, 2.8, '#c2b59e', [0, 0.03, -2.0], M.scene);

  // Pagar halaman, tiang lampu jalan hangat, pohon & semak bergerak
  R.pagar(M, { jenis: 'tembok', panjang: 14, tinggi: 1.05, gerbang: { lebar: 2.2, di: 0.5 }, pos: [0, 0, 2.2] });
  R.tiangLampu(M, { pos: [3.1, 0, 2.6], menyala: true, kuat: 2.4 });
  R.pohon(M, { jenis: 'mangga', pos: [-5.6, 0, -2.6], skala: 0.95 });
  R.pohon(M, { jenis: 'pisang', pos: [4.8, 0, -3.1], skala: 0.9 });
  R.semak(M, { jenis: 'bunga', pos: [-2.6, 0, 0.3], lebar: 1.9, tinggi: 0.65 });
  R.semak(M, { jenis: 'bunga', pos: [2.7, 0, 0.25], lebar: 1.7, tinggi: 0.6 });

  // Rumah tetangga di latar kanan-kiri agar bingkai 9:16 kaya kedalaman
  R.bangunan(M, { gaya: 'kampung', zaman: 'kini', malam: true, pos: [-11, 0, -8], putar: 0.25, warna: '#c8b99e' });
  R.bangunan(M, { gaya: 'kampung', zaman: 'kini', malam: true, pos: [11, 0, -7.5], putar: -0.22, warna: '#d0c2ad' });

  // Lampu teras praktis hangat di atas kepala Arman
  lampuTeras = K.lampu('#ffcf86', 4.5, 9, [0, 2.7, -1.2], M.scene);

  // Rak sandal kayu kecil di samping pintu
  const rak = R.rak(M, { jenis: 'barang', lebar: 0.9, tinggi: 0.6, tingkat: 2, pos: [-1.15, 0.06, -2.35], warna: '#6e4c30' });

  // Sepasang sandal jepit Swallow milik bapak di lantai teras
  sandalLantai1 = buatSandalSwallow(M, K, { skala: 1.15, becek: true, sisi: 1 });
  sandalLantai1.position.set(0.32, 0.065, -1.45);
  sandalLantai1.rotation.y = 0.25;
  M.scene.add(sandalLantai1);

  sandalLantai2 = buatSandalSwallow(M, K, { skala: 1.15, becek: true, sisi: -1 });
  sandalLantai2.position.set(0.56, 0.065, -1.52);
  sandalLantai2.rotation.y = -0.18;
  M.scene.add(sandalLantai2);

  // TOKOH TETAP: Arman (LIDI GENDUT — 3D kurus jangkung)
  arman = PU.pasang(M, 'orangLidi', {
    pos: [0, 0.06, -1.6], putar: 0.08,
    badan: 'kurus', tinggi: 1.68, ciri: false, perlengkapan: false,
    terangi: 0.3,
    rupa: {
      atasan: { jenis: 'kaos', warna: W.hijau, lengan: 'tanpa' },
      bawahan: { jenis: 'celanaPendek', warna: W.cokelat },
      sepatu: false,
      wajah: { tahiLalat: true, kelopak: 0.65 },
      luar: { namaDada: 'ARMAN', idCard: W.krem },
    },
  });
  pasangCiriArman(arman, K);

  // Raket nyamuk yang selalu dibawa Arman (di tangan kiri)
  raketArman = buatRaketNyamuk(M, K);
  raketArman.position.set(0, -0.02, 0.04);
  raketArman.rotation.set(0.15, 0.1, -0.2);
  if (arman.userData.titik && arman.userData.titik.tanganKiri) {
    arman.userData.titik.tanganKiri.add(raketArman);
  } else {
    arman.add(raketArman);
  }

  // Sandal hero yang diangkat Arman ke mulut
  sandalTangan = buatSandalSwallow(M, K, { skala: 1.25, becek: true, sisi: 1 });
  sandalTangan.visible = false;
  M.scene.add(sandalTangan);

  // Ilusi roti tawar (muncul di Shot 4)
  rotiIlusi = buatRotiTawar(M, K);
  rotiIlusi.position.set(-0.42, 1.65, -1.35);
  rotiIlusi.visible = false;
  M.scene.add(rotiIlusi);

  // Papan peringatan "JANGAN!" di Hook
  papanPeringatan = PU.pasang(M, 'papanCerita', {
    teks: 'JANGAN!', gaya: 'peringatan', lebar: 1.15, tinggi: 0.45, pos: [-0.45, 2.08, -1.85],
  });

  // Punchline: Arman yang berubah menjadi sandal
  armanSandal = buatArmanJadiSandal(M, K);
  armanSandal.position.set(0, 0.06, -1.72);
  armanSandal.visible = false;
  M.scene.add(armanSandal);

  // Raket nyamuk bersandar di dekat Arman-sandal pada punchline
  raketSandar = buatRaketNyamuk(M, K);
  raketSandar.position.set(-0.42, 0.06, -1.62);
  raketSandar.rotation.set(-0.22, 0.3, -0.35);
  raketSandar.visible = false;
  M.scene.add(raketSandar);

  // Debu hangat & kunang-kunang di sekitar lampu teras (dunia tetap hidup)
  debuTeras = SINEMA.dunia.partikel(M, {
    jenis: 'debu', pusat: [0, 1.6, -1.2], kotak: [6, 2.8, 5],
    jumlah: 140, warna: '#ffe2a6', terang: 1.4, ukuran: 0.012,
  });
}

function gerak(t) {
  // Papan peringatan hanya di Hook
  const mPapan = sstep(0.25, 0.55, t) * (1 - sstep(3.9, 4.35, t));
  papanPeringatan.visible = mPapan > 0.01;
  papanPeringatan.userData.atur({ muncul: mPapan });

  // Transisi akhir: Arman menjadi sandal!
  const jadiSandal = t >= T.jadiSandal;
  arman.visible = !jadiSandal;
  armanSandal.visible = jadiSandal;
  raketSandar.visible = jadiSandal;

  if (jadiSandal) {
    const dt = t - T.jadiSandal;
    const pop = 1 + 0.14 * Math.exp(-dt * 7) * Math.sin(dt * 18);
    armanSandal.scale.setScalar(pop);
    armanSandal.rotation.z = 0.05 * Math.sin(t * 1.4);
    sandalTangan.visible = false;
    sandalLantai1.visible = true;
    sandalLantai2.visible = true;
    rotiIlusi.visible = false;
    return;
  }

  // Gerak Arman per babak
  if (t < T.contoh) {
    // Shot 1: Hook — pegang sandal dekat mulut, mata ngantuk berat
    arman.position.set(0, 0.06, -1.6);
    arman.rotation.y = 0.08 + 0.05 * Math.sin(t * 1.3);
    arman.userData.atur({
      t, kelopak: 0.72, sedih: 0.25,
      tangan: { kanan: [1.55, 0.4, 0.75], kiri: [0.3, -0.1, 0.25] },
      goyang: 0.04,
    });
    sandalTangan.visible = true;
    sandalTangan.position.set(0.14, 1.34 + 0.015 * Math.sin(t * 2.5), -1.32);
    sandalTangan.rotation.set(0.6, 0.25, -0.45);
    sandalLantai1.visible = false;
    rotiIlusi.visible = false;
  } else if (t < T.ambil) {
    // Shot 2: Arman jalan gontai pulang kerja menuju teras
    const k = sstep(T.contoh, 9.6, t);
    const z = lerp(2.6, -1.6, k);
    const x = lerp(0.45, 0.0, k);
    const berjalan = t < 9.5;
    arman.position.set(x, 0.06, z);
    arman.rotation.y = berjalan ? Math.atan2(0.0 - 0.45, -1.6 - 2.6) * 0.25 : 0.08;
    const jarak = (1 - k) * 4.2;
    arman.userData.atur({
      t,
      jalan: berjalan ? (4.2 - jarak) / (arman.userData.langkahM || 0.7) : 0,
      langkah: berjalan ? 0.65 : 0,
      bungkuk: 0.22,
      kelopak: 0.78,
      sedih: 0.2,
      tangan: { kiri: [0.35, -0.15, 0.2] },
    });
    sandalTangan.visible = false;
    sandalLantai1.visible = true;
    rotiIlusi.visible = false;
  } else if (t < T.roti) {
    // Shot 3: Membungkuk ambil sandal lalu angkat ke mulut
    const ambil = sstep(11.3, 13.0, t);
    const angkat = sstep(13.2, 15.1, t);
    arman.position.set(0, 0.06, -1.6);
    arman.rotation.y = 0.25 * (1 - angkat);
    arman.userData.atur({
      t,
      bungkuk: 0.55 * ambil * (1 - angkat),
      kelopak: 0.82,
      tangan: {
        kanan: [lerp(0.1, 1.85, angkat), 0.35, lerp(0.3, 0.85, angkat)],
        kiri: [0.3, -0.1, 0.2],
      },
    });
    const pegang = t > 13.1;
    sandalLantai1.visible = !pegang;
    sandalTangan.visible = pegang;
    if (pegang) {
      sandalTangan.position.set(lerp(0.28, 0.06, angkat), lerp(0.35, 1.4, angkat), lerp(-1.4, -1.31, angkat));
      sandalTangan.rotation.set(lerp(0, 0.85, angkat), 0.2, lerp(0.2, -0.35, angkat));
    }
    rotiIlusi.visible = false;
  } else if (t < T.kunyah) {
    // Shot 4: Awalnya mengira roti tawar!
    arman.position.set(0, 0.06, -1.6);
    arman.rotation.y = 0.06;
    arman.userData.atur({
      t, nikmat: 0.9, kelopak: 0.85,
      tangan: { kanan: [1.75, 0.25, 0.85], kiri: [0.3, -0.1, 0.2] },
      simbol: { cinta: [16.9, 19.1] },
    });
    sandalTangan.visible = true;
    sandalTangan.position.set(0.05, 1.38, -1.32);
    sandalTangan.rotation.set(0.9, 0.15, -0.3);
    sandalLantai1.visible = false;
    // Roti tawar melayang imajinatif di samping kepala
    const mr = sstep(16.5, 17.0, t) * (1 - sstep(18.9, 19.3, t));
    rotiIlusi.visible = mr > 0.01;
    rotiIlusi.scale.setScalar(mr * 0.95);
    rotiIlusi.position.set(-0.36, 1.65 + 0.04 * Math.sin(t * 4), -1.38);
    rotiIlusi.rotation.set(0, 0.35 + 0.25 * Math.sin(t * 2.2), 0.1 * Math.sin(t * 3));
  } else if (t < T.becek) {
    // Shot 5: Kunyah 3× → sadar sandal Swallow milik bapaknya!
    const kunyah = t < T.sadar ? Math.max(0, Math.sin((t - T.kunyah) * 6.8)) : 0;
    const sadar = sstep(T.sadar - 0.15, T.sadar + 0.25, t);
    arman.position.set(0, 0.06, -1.6);
    arman.rotation.y = 0.05;
    arman.userData.atur({
      t,
      kelopak: lerp(0.55, 0.0, sadar),
      kaget: sadar,
      melongo: sadar,
      gemetar: sadar * 0.65,
      bicara: t < T.sadar ? kunyah * 0.8 : 0,
      tangan: { kanan: [1.65 - 0.15 * sadar, 0.3, 0.8], kiri: [0.35 + 0.4 * sadar, -0.2, 0.3] },
      simbol: { kaget: [T.sadar, T.becek - 0.2] },
    });
    sandalTangan.visible = true;
    sandalTangan.position.set(0.06 + 0.12 * sadar, 1.38 - 0.04 * kunyah - 0.05 * sadar, -1.31 + 0.05 * sadar);
    sandalTangan.rotation.set(0.95 - 0.45 * sadar, 0.15, -0.3 + 0.25 * sadar);
    sandalLantai1.visible = false;
    rotiIlusi.visible = false;
  } else if (t < T.sejak) {
    // Shot 6: Close-up sandal kotor tanah becek + Arman jijik
    arman.position.set(0, 0.06, -1.6);
    arman.rotation.y = 0.05;
    arman.userData.atur({
      t,
      kelopak: 0.12,
      marah: 0.55,
      sedih: 0.65,
      keringat: 1,
      gemetar: 0.4,
      geleng: 0.35 * Math.sin(t * 9),
      tangan: { kanan: [1.4, 0.2, 0.6], kiri: [0.35, -0.1, 0.25] },
      simbol: { keringat: [T.becek + 0.3, T.sejak - 0.2] },
    });
    sandalTangan.visible = true;
    sandalTangan.position.set(0.08, 1.3 + 0.015 * Math.sin(t * 3), -1.18);
    sandalTangan.rotation.set(0.35, 0.1 + 0.35 * Math.sin(t * 1.1), 0.12);
    sandalLantai1.visible = false;
    rotiIlusi.visible = false;
  } else {
    // Shot 7: Sejak kejadian itu, Arman melotot tidak pernah mengantuk lagi!
    arman.position.set(0, 0.06, -1.6);
    arman.rotation.y = 0.04;
    arman.userData.atur({
      t,
      kelopak: 0.0,
      kaget: 0.6,
      tangan: { kanan: [0.2, 0.0, 0.15], kiri: [0.35, -0.1, 0.25] },
    });
    sandalTangan.visible = false;
    sandalLantai1.visible = true;
    rotiIlusi.visible = false;
  }
}

function kamera(t) {
  let s = K_POS[K_POS.length - 1];
  for (const k of K_POS) {
    if (t >= k.mulai && t < k.sampai) { s = k; break; }
  }
  const u = A.jepit((t - s.mulai) / Math.max(0.01, s.sampai - s.mulai));
  const e = u * u * (3 - 2 * u);
  // Getar tipis saat sadar sandal Swallow (detik 22.2–22.9)
  const guncang = (t > T.sadar && t < T.sadar + 0.6) ? 0.035 * Math.exp(-(t - T.sadar) * 6) * Math.sin(t * 48) : 0;
  return {
    pos: [lerp(s.dari[0], s.ke[0], e) + guncang, lerp(s.dari[1], s.ke[1], e) + guncang * 0.6, lerp(s.dari[2], s.ke[2], e)],
    target: s.target,
    fov: s.fov,
  };
}

SINEMA.film({
  judul: 'Jangan Ngemil Sandal Pas Ngantuk',
  durasi: DUR,
  fps: 30,
  ukuran: [1080, 1920],
  lensa: { fov: 40, jauh: 600, genggam: 0.9, bukaan: 0.025, fokus: (t, jarak) => jarak },
  kamera,
  ao: { radius: 0.7, kuat: 0.85, langsung: 0.3 },
  grade: SINEMA.gradeLidi(LANGIT, { eksposur: -0.22 }),
  teks: { kata: KATA_CADANGAN, gaya: { maks: 3, y: 0.8, aksen: '#FFD23F', kunci: ['Arman.', 'Swallow', 'sandal.'] } },
  suasana: 'malam',
  suara: [
    { t: 0.4, bunyi: 'hentak', kuat: 0.32 },
    { t: 13.5, bunyi: 'kayu', kuat: 0.22 },
    { t: 16.7, bunyi: 'ding', kuat: 0.26 },
    { t: 20.5, bunyi: 'pop', kuat: 0.22 },
    { t: 21.1, bunyi: 'pop', kuat: 0.22 },
    { t: 21.7, bunyi: 'pop', kuat: 0.24 },
    { t: 22.3, bunyi: 'dum', kuat: 0.36 },
    { t: 26.8, bunyi: 'wahwah', kuat: 0.28 },
    { t: 34.25, bunyi: 'boing', kuat: 0.34 },
  ],
  bangun,
  gerak,
});
})();
