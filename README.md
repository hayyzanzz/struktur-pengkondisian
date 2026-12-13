# Struktur Pengkondisian — Kumpulan Tugas Struktur Pengkondisian

Kumpulan tugas algoritma **CLI interaktif** berbasis Node.js: pilih tugas dari menu panah ↑↓, masukkan nilai, dan lihat hasilnya di dalam kotak rapi.

## Tugas yang tersedia

1. **Cek Ganjil Genap** — cek apakah angka genap atau ganjil
2. **Nilai Terbesar Dua Input** — cari nilai terbesar dari dua inputan
3. **Cek Kelipatan 10** — cek apakah angka merupakan kelipatan 10
4. **Status Zat** — tentukan zat padat, cair, atau gas berdasarkan suhu
5. **Predikat Nilai** — tentukan predikat nilai (A, B, C, D, E, out of range)

## Cara pakai

### Jalankan langsung dari GitHub (tanpa install manual)

Pastikan **Node.js** (≥ v14) dan **git** terpasang, lalu:

```bash
npx github:hayyzanzz/struktur-pengkondisian
```

Windows: ketik perintah yang sama di **Windows Terminal / PowerShell / Command Prompt** — bekerja sama.

### Install manual (clone)

```bash
git clone https://github.com/hayyzanzz/struktur-pengkondisian.git
cd struktur-pengkondisian
npm install
node struktur-pengkondisian.js
```

## Teknologi

Node.js, [`prompts`](https://github.com/terkelg/prompts) (menu), [`prompt-sync`](https://github.com/enquirer/prompt-sync) (pertanyaan), [`chalk`](https://github.com/chalk/chalk) (warna), [`boxen`](https://github.com/sindresorhus/boxen) (kotak), [`figlet`](https://github.com/patorjk/figlet.js) + [`gradient-string`](https://github.com/bokub/gradient-string) (banner).

## Alur

```
npx github:hayyzanzz/struktur-pengkondisian  →  banner PENGKONDISIAN  →  pilih tugas  →  masukkan nilai  →  kotak HASIL
```

## License

MIT
