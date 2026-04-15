# 📸 Panduan Lengkap: Cara Memasukkan Foto di MiJU

Dokumen ini menjelaskan cara memasukkan foto ke dalam website MiJU. Ada beberapa cara, pilih yang paling sesuai dengan kebutuhan Anda.

## 📁 Struktur Folder Foto

Sebelum mulai, pastikan Anda sudah membuat folder untuk menyimpan foto Anda:

```
frontend_web/
├── public/
│   ├── images/
│   │   ├── curec/
│   │   │   ├── supplier-preview.png
│   │   │   ├── vip-preview.png
│   │   │   └── showcase/
│   │   │       ├── curec-1.png
│   │   │       ├── curec-2.png
│   │   │       └── ... (lebih banyak foto)
│   │   ├── claw/
│   │   │   ├── guild-hero.png
│   │   │   └── contributors/
│   │   │       ├── contributor-1.png
│   │   │       ├── contributor-2.png
│   │   │       └── contributor-3.png
│   │   └── home/
│   │       ├── hero-background.png
│   │       └── ... (hero images)
```

---

## 🔧 Cara 1: Update File TypeScript Langsung (REKOMENDASI)

### A. CUREC - Be Our Supplier & Interested in VIP

**File:** `src/app/curec/page.tsx`

Cari bagian ini di dalam file:

```tsx
// Option 1: Be Our Supplier
<div className="w-full h-72 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center overflow-hidden relative">
  <div className="text-center text-white">
    <p className="text-sm opacity-80">Upload your photo here</p>
    <p className="text-xs opacity-60 mt-2">Replace this with your image</p>
  </div>
  {/* Image will be here - see guide below */}
</div>
```

Ganti dengan:

```tsx
<div className="w-full h-72 relative overflow-hidden">
  <Image
    src="/images/curec/supplier-preview.png"
    alt="Be Our Supplier"
    fill
    className="object-cover"
    priority
  />
</div>
```

**Jangan lupa tambahkan import di bagian atas file:**

```tsx
import Image from 'next/image';
```

### B. CUREC - Showcase Photos (Carousel)

Cari looping section di CUREC page yang ada 10 items:

```tsx
{[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((item, index) => (
  <div key={index} className="flex-shrink-0 w-64 h-48 md:h-64 rounded-xl overflow-hidden shadow-lg bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center group cursor-pointer">
    <div className="text-center text-gray-600 dark:text-gray-300 group-hover:scale-105 transition-transform duration-300">
      <p className="text-sm opacity-80">Upload CUREC photo #{item}</p>
      <p className="text-xs opacity-60 mt-2">Photo placeholder</p>
    </div>
  </div>
))}
```

Ganti dengan:

```tsx
{[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((item, index) => (
  <div
    key={index}
    className="flex-shrink-0 w-64 h-48 md:h-64 rounded-xl overflow-hidden shadow-lg relative group cursor-pointer"
  >
    <Image
      src={`/images/curec/showcase/curec-${((index % 5) + 1)}.png`}
      alt={`CUREC Showcase ${index + 1}`}
      fill
      className="object-cover group-hover:scale-105 transition-transform duration-300"
    />
  </div>
))}
```

### C. CLAW - Guild Join Section

**File:** `src/app/claw/page.tsx`

Cari bagian:

```tsx
<div className="w-full h-96 bg-gradient-to-br from-amber-400 via-orange-500 to-red-600 flex items-center justify-center overflow-hidden relative">
  <div className="text-center text-white">
    <Users className="w-20 h-20 mx-auto mb-4 opacity-80" />
    <p className="text-lg opacity-90">Upload your guild photo here</p>
    <p className="text-sm opacity-70 mt-2">Replace this with your image</p>
  </div>
</div>
```

Ganti dengan:

```tsx
<div className="w-full h-96 relative overflow-hidden">
  <Image
    src="/images/claw/guild-hero.png"
    alt="Join Our Guild"
    fill
    className="object-cover"
    priority
  />
</div>
```

### D. CLAW - Top Contributors Photos

Cari array `topContributors` dan update contributor photos:

```tsx
const topContributors = [
  {
    id: 1,
    name: 'Contributors Name 1',
    image: '/images/claw/contributors/contributor-1.png',
    title: 'Guild Member',
  },
  {
    id: 2,
    name: 'Contributors Name 2',
    image: '/images/claw/contributors/contributor-2.png',
    title: 'Guild Member',
  },
  {
    id: 3,
    name: 'Contributors Name 3',
    image: '/images/claw/contributors/contributor-3.png',
    title: 'Guild Member',
  },
];
```

Kemudian update render JSX photo:

```tsx
{topContributors.map((contributor, index) => (
  <motion.div
    key={contributor.id}
    className="text-center"
    variants={contributorVariants}
  >
    {/* Photo Placeholder */}
    <div className="mb-6 mx-auto w-48 h-48 rounded-2xl overflow-hidden shadow-lg relative">
      <Image
        src={contributor.image}
        alt={contributor.name}
        fill
        className="object-cover"
      />
    </div>
    {/* ... rest of the code */}
  </motion.div>
))}
```

---

## 🚀 Cara 2: Menggunakan HTML img Tag (Alternatif)

Jika Anda tidak ingin menggunakan `Image` component dari Next.js, Anda bisa menggunakan HTML `img` tag biasa:

```tsx
<img 
  src="/images/curec/supplier-preview.png" 
  alt="Be Our Supplier"
  className="w-full h-full object-cover"
/>
```

**Kelebihan:** Lebih simple
**Kekurangan:** Tidak ada optimisasi performa dari Next.js

---

## ✅ Checklist Memasukkan Foto

- [ ] Buat folder `public/images/` di root project
- [ ] Organisir foto ke dalam subfolder (curec, claw, home)
- [ ] Siapkan ukuran foto yang sesuai:
  - **Hero images:** Min 1200x600px
  - **Card images:** Min 600x600px
  - **Carousel images:** Min 500x400px
  - **Contributor photos:** Min 400x400px (preferably square)
- [ ] Buat file PNG atau JPG (format image biasa)
- [ ] Update setiap file `.tsx` dengan path ke foto yang benar
- [ ] Test di browser dengan `npm run dev`

---

## 🎨 Ukuran Foto yang Direkomendasikan

| Bagian | Dimensi | Format |
|--------|---------|--------|
| Be Our Supplier | 600x400px | PNG/JPG |
| Interested in VIP | 600x400px | PNG/JPG |
| CUREC Showcase | 500x400px | PNG/JPG |
| Guild Hero | 1000x800px | PNG/JPG |
| Contributors | 400x400px | PNG/JPG (Square) |

---

## 🔍 Testing Foto

Setelah memasukkan foto:

1. Jalankan server development:
   ```bash
   npm run dev
   ```

2. Buka browser: `http://localhost:3000`

3. Navigasi ke halaman CUREC dan CLAW

4. Pastikan foto tampil dengan baik

5. Cek responsive di mobile dan desktop

---

## 📌 Tips Penting

### File Naming
- Gunakan nama file yang jelas: `curec-1.png`, `contributor-1.png`
- Hindari spasi dan karakter khusus
- Gunakan lowercase

### Optimasi Performa
- Compress foto sebelum upload (gunakan tool seperti TinyPNG)
- Ukuran ideal < 500KB per gambar
- Gunakan format WebP untuk performa lebih baik

### Next.js Image Component
Anda bisa menggunakan `Image` dari `'next/image'` untuk:
- Automatic responsive sizing
- Lazy loading
- Format optimization
- Better performance

```tsx
import Image from 'next/image';

<Image
  src="/images/curec/supplier-preview.png"
  alt="Description"
  width={600}
  height={400}
  priority  // Gunakan hanya untuk above-the-fold images
/>
```

---

## 🆘 Troubleshooting

### Foto tidak muncul
- Pastikan path file benar (case-sensitive di Linux/Mac)
- Pastikan file ada di folder `public/`
- Cek console browser (F12) untuk error message

### Foto terlalu besar/kecil
- Sesuaikan ukuran foto source
- Atau gunakan CSS classes to scale: `w-full h-full object-cover`

### Foto blur atau kualitas buruk
- Gunakan foto dengan resolusi lebih tinggi
- Untuk `Image` component, atur `quality={100}`

---

## 📚 File yang Perlu Dimodifikasi

- `src/app/curec/page.tsx` - CUREC page dengan 2 options dan carousel
- `src/app/claw/page.tsx` - CLAW page dengan guild option dan contributors
- (Optional) `src/app/(app)/page.tsx` - Home page jika ingin tambah foto hero

---

## 💡 Contoh Lengkap

Berikut contoh lengkap update CUREC page dengan foto:

**public/images/curec/** (folder structure):
```
curec/
├── supplier-preview.png
├── vip-preview.png
└── showcase/
    ├── curec-1.png
    ├── curec-2.png
    ├── curec-3.png
    ├── curec-4.png
    └── curec-5.png
```

**src/app/curec/page.tsx** (updated component):
```tsx
import Image from 'next/image';
// ... existing imports

export default function CURECPage() {
  // ... existing code

  return (
    <div className="...">
      {/* Change Be Our Supplier section */}
      <motion.div className="group relative h-full" variants={itemVariants} whileHover={{ y: -8 }}>
        <div className="...">
          <div className="w-full h-72 relative overflow-hidden">
            <Image
              src="/images/curec/supplier-preview.png"
              alt="Be Our Supplier"
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* ... rest of the component */}
        </div>
      </motion.div>
      
      {/* Change carousel section */}
      <div className="relative overflow-hidden h-48 md:h-64">
        <motion.div className="flex gap-6" animate={{ x: scrollY * 0.3 }}>
          {[1, 2, 3, 4, 5, 1, 2, 3, 4, 5].map((item, index) => (
            <div key={index} className="flex-shrink-0 w-64 h-48 md:h-64 rounded-xl overflow-hidden shadow-lg relative">
              <Image
                src={`/images/curec/showcase/curec-${((index % 5) + 1)}.png`}
                alt={`CUREC Showcase ${index + 1}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
```

---

**Sudah siap? Mulai copy foto Anda ke folder `public/images/` dan update file-file di atas!** 🚀
