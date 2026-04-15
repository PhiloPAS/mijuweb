# 📸 Cara Insert Foto CUREC - Easy Guide

## ✅ Yang Sudah Dilakukan

Saya sudah update kode untuk menerima foto di:
- **Be Our Supplier** section
- **Interested in VIP** section (dengan text "unlimited Surg-E")

## 📁 Langkah 1: Siapkan Folder

Buat folder di laptop Anda untuk menyimpan 2 foto yang akan diupload:
```
Foto 1: Be Our Supplier (untuk supplier-preview.png)
Foto 2: Interested in VIP (untuk vip-preview.png)
```

## 🖼️ Langkah 2: Ukuran Foto yang Benar

Code sudah diset dengan ukuran **h-72** (288 pixel tinggi). Untuk hasil terbaik:

- **Supplier Photo**: Lebar x Tinggi = **600 x 288 pixel** (aspect ratio 2.08:1)
- **VIP Photo**: Lebar x Tinggi = **600 x 288 pixel** (aspect ratio 2.08:1)

Atau Anda bisa menggunakan:
- **1200 x 576 pixel** (2x lebih besar, untuk retina display)

Atau biar website auto-crop:
- Minimal **600 x 300 pixel** (website akan auto-cover ke ukuran yang cocok)

## 📤 Langkah 3: Upload Foto

1. Buat folder: `public/images/curec/`

2. Copy 2 foto yang sudah disiapkan ke folder tersebut dengan nama:
   - `supplier-preview.png` atau `.jpg` 
   - `vip-preview.png` atau `.jpg`

3. Struktur folder seharusnya begini:
```
frontend_web/
└── public/
    └── images/
        └── curec/
            ├── supplier-preview.png   ← Foto Anda
            └── vip-preview.png        ← Foto Anda
```

## ✅ Verification

Setelah upload:

```bash
npm run dev
```

Buka: `http://localhost:3000/curec`

**Harusnya akan melihat:**
- ✅ Foto Anda muncul di "Be Our Supplier" card
- ✅ Foto Anda muncul di "Interested in VIP" card
- ✅ Text: "Unlock exclusive benefits and unlimited Surg-E with our VIP program."
- ✅ Navbar muncul di atas

## 🎨 Tips untuk Beste Quality

### Resize Foto:
Gunakan online tools seperti:
- https://www.birme.net (free, auto-resize)
- Atau PowerPoint/Google Slides

### Compression:
Untuk file size lebih kecil:
- https://tinypng.com (compress PNG/JPG)

### Format:
Prefer **PNG** untuk transparency, atau **JPG** untuk smaller file size

---

## 💡 Alternatif: Update Path Code

Jika folder Anda berbeda, edit file:
`src/app/(app)/curec/page.tsx`

Cari:
```tsx
<Image
  src="/images/curec/supplier-preview.png"
  ...
/>
```

Ganti path sesuai lokasi folder Anda (misal: `/images/my-photos/supplier.png`)

---

## ✨ Selesai!

Letakkan foto Anda di folder `public/images/curec/` dan refresh halaman. Foto seharusnya langsung muncul! 🎉
