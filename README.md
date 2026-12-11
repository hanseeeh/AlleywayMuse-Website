# Alleyway Muse

Web company profile untuk kedai kopi Alleyway Muse. Fokusnya nanti ke dua hal:
cerita perjalanan kedai dan menu yang dijual. Tanpa database, semua konten
disimpan sebagai data statis di `src/data`.

Saat ini situs hanya menampilkan halaman coming soon. Struktur proyek dan
design token sudah siap dipakai.

## Teknologi

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- TypeScript

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi
npm run lint
```

## Struktur

```
src/
  app/
    page.tsx          Halaman coming soon
    layout.tsx        Font dan metadata
    globals.css       Design token dan style dasar
  components/         Komponen tampilan (masih kosong)
  data/               Tipe dan isi konten
  lib/                Helper format harga dan tanggal
public/events/        Tempat menyimpan foto dokumentasi
```

## Rencana halaman

| Rute      | Isi                                  | Sumber data       |
| --------- | ------------------------------------ | ----------------- |
| `/`       | Beranda                              | `site.ts`         |
| `/cerita` | Timeline perjalanan kedai            | `milestones.ts`   |
| `/menu`   | Daftar menu per kategori             | `menu.ts`         |
| `/event`  | Dokumentasi event beserta fotonya    | `events.ts`       |

Tiap file di `src/data` sudah berisi definisi tipe dan daftar kosong, jadi
tinggal diisi tanpa mengubah tipenya.

## Menambah foto event

Simpan file di `public/events/`, lalu rujuk lewat `src` pada `events.ts`:

```ts
photos: [
  { src: "/events/pasar-gang-01.jpg", alt: "Deskripsi singkat isi foto" },
]
```

## Design token

Warna dan font didefinisikan di blok `@theme` pada `src/app/globals.css`:
`tile-900` sampai `tile-500` untuk permukaan, `plaster` untuk teks, `brass`
untuk aksen. Font display Bricolage Grotesque, font teks Newsreader.
