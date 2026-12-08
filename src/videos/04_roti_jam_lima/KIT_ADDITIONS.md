# Penambahan kit untuk "Roti Jam Lima" (04_roti_jam_lima)

Prop baru bergaya kit (flat toon, outline gelap, material standar) di `set.tsx`:
- `BakeryRackProp` — rak roti kayu 3 susun di depan toko BAKERY (x -7.0, z 6.55):
  2 tiang + 3 rak + 6 roti asli (cokelat keemasan) + 1 roti pajangan kayu
  (kayu pucat #b98a4a, strip gelap, di rak atas). Di shot 'temu' roti pajangan
  meluncur maju 0.18 m + miring saat baker mengambilnya; tetap maju di
  'penjelasan' / 'end'.
- `CashCounterProp` — meja kasir + laci kasir (x -5.0, z 6.7); laci terbuka
  0.14 m di shot 'bukti' saat polisi memeriksanya.

Kamera (takes.ts): prop bernama `bakery_rack` dan `loaf_kayu` untuk insert ECU
tepat saat kata "roti" (temu) dan "kayu." (penjelasan) diucapkan.

Karakter: semua dari bank 20 karakter (baker, kid, grandma, cop) — tanpa
karakter baru. Ekspresi yang dipakai sudah ada di engine (confused,
suspicious, determined dari v1 03_kunci_laci).
