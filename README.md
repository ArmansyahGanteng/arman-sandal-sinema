# Jangan Ngemil Sandal Pas Ngantuk (`LIDI GENDUT`)

Proyek film pendek 3D menggunakan **Kreatorlab Mesin Sinema** (9:16, 38,2 detik, 30 fps) dengan tokoh tetap **Arman**.

## Cara Render ke MP4 (Paling Cepat)
1. Unduh file **`arman-sandal-studio.zip`** dari repositori ini.
2. Buka **`https://member.kreatorlab.id/studio`** di browser HP atau laptop.
3. Pilih file `arman-sandal-studio.zip`.
4. Klik **Uji 3 detik** untuk pratinjau cepat, lalu tekan **Render**. Video MP4 akan dibuat langsung di perangkatmu.

## Render Lokal (Opsional)
Jika punya komputer dengan Chrome + `ffmpeg` + skill `kreatorlab-mesin-sinema`:
```bash
python3 <folder-skill>/sinema.py rakit proyek/arman-sandal --mutu draf
python3 <folder-skill>/sinema.py rakit proyek/arman-sandal --mutu final
```

## Isi Repositori
- `arman-sandal-studio.zip` — paket Studio siap render
- `proyek/arman-sandal/` — `proyek.json`, `naskah.txt`, `kata.json`, `vo.mp3`
- `film/teras-arman/` — `film.js`, `index.html`

> *Catatan:* `kata.json` diperkirakan dari durasi asli `vo.mp3` (38,11 dtk). Jika memiliki `whisper-cli` di komputer lokal, jalankan `sinema.py kata proyek/arman-sandal` agar waktu subtitle lebih presisi.

## KARTU TOKOH
- **Nama:** Arman
- **Gaya:** LIDI GENDUT (`orangLidi`, 3D)
- **Rupa:** Laki-laki remaja (16 tahun), gigi kelinci, tahi lalat di pipi kanan, mata malas (kelopak 0,65 saat normal/ngantuk, melotot saat kaget).
- **Pakaian & properti:** Mahkota kecil miring di atas kepala, kaos singlet tanpa lengan, celana pendek, tanpa alas kaki, masker medis di dagu, plester di hidung, name tag **"ARMAN"** di dada, selalu membawa **raket nyamuk** di tangan kiri.
- **Warna (hex):**
  - Kaos singlet & gagang/bingkai raket nyamuk: Hijau army `#5A6B3A`
  - Celana pendek & leher raket: Cokelat `#8B5E3C`
  - Plester hidung, grip raket, name tag: Krem `#E9DCC9`
  - Mahkota kecil miring: Emas `#D9AE3B`
  - Masker di dagu: Biru muda `#CFE4EA`
- **Proporsi:** Badan kurus jangkung (`badan: 'kurus'`, `tinggi: 1.68` m).
- **Kebiasaan:** Sok tahu tapi sering benar.
