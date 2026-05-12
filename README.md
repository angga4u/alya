# 🌸 Website Alya Hana Tamira

Website super gemas dan lucu bertema pink untuk **Alya Hana Tamira**! 💕

---

## 🚀 Cara Menjalankan

### 1. Install dependencies
```bash
npm install
```

### 2. Jalankan development server
```bash
npm run dev
```

### 3. Buka di browser
```
http://localhost:3000
```

---

## 🖼️ Cara Ganti Foto Hana

Taruh foto-foto Hana di folder `public/images/` dengan nama file:

| File | Keterangan |
|------|------------|
| `hana-1.jpg` | Foto utama / senyum |
| `hana-2.jpg` | Foto dengan pangsit |
| `hana-3.jpg` | Foto lagi ngerajut |
| `hana-4.jpg` | Foto koleksi photobooth |
| `hana-5.jpg` | Foto lagi rakit lego |
| `hana-6.jpg` | Foto drakor marathon |
| `hana-7.jpg` | Foto mood musik Kahitna |
| `hana-8.jpg` | Foto zaman renang |

Foto profile utama di About Section:
- Edit file `src/components/sections/AboutSection.tsx`
- Cari bagian "Foto Hana here! 📸" dan ganti dengan `<Image src="/images/hana-profile.jpg" ... />`

---

## 🎵 Cara Ganti Audio / Lagu Kahitna

1. Taruh file audio di: `public/audio/kahitna.mp3`
2. Format yang didukung: `.mp3`, `.ogg`, `.wav`
3. Kalau mau ganti nama file, edit `src/components/sections/AboutSection.tsx` bagian:
   ```html
   <audio ref={audioRef} src="/audio/kahitna.mp3" ... />
   ```

---

## 📁 Struktur Folder

```
alya-hana-website/
├── public/
│   ├── images/          ← Taruh foto-foto Hana di sini
│   └── audio/           ← Taruh file audio di sini
├── src/
│   ├── app/
│   │   ├── layout.tsx   ← Root layout + metadata
│   │   └── page.tsx     ← Main page (gabungan semua section)
│   ├── components/
│   │   ├── navbar/
│   │   │   └── Navbar.tsx        ← Menu navigasi
│   │   └── sections/
│   │       ├── BerandaSection.tsx ← Section beranda + slideshow
│   │       ├── AboutSection.tsx   ← Section about + audio player
│   │       ├── PesanSection.tsx   ← Section pesan dari kreator
│   │       ├── GaleriSection.tsx  ← Section galeri foto
│   │       └── Footer.tsx         ← Footer
│   └── styles/
│       └── globals.css  ← Global styles + animasi custom
├── package.json
├── tailwind.config.ts
└── next.config.mjs
```

---

## 🎨 Fitur Website

- ✅ **Navbar** responsif dengan smooth scroll
- ✅ **Beranda** dengan slideshow banner otomatis (5 tema berbeda)
- ✅ **About** dengan profil, fun facts lucu, foto grid, dan audio player Kahitna
- ✅ **Pesan** dengan amplop-amplop yang bisa dibuka satu per satu
- ✅ **Galeri** dengan filter tag, polaroid style, dan lightbox zoom
- ✅ **Footer** dengan info lengkap
- ✅ **Tema pink** di seluruh halaman
- ✅ **Animasi** lucu dan gemas di mana-mana
- ✅ **Responsive** untuk mobile dan desktop

---

## 🛠️ Build untuk Production

```bash
npm run build
npm run start
```

---

Dibuat dengan 💗 untuk **Alya Hana Tamira** 🌸
