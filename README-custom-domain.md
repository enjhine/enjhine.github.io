# Custom Domain: Subdomain *.enjhine.xyz untuk Client

Dokumen ini menjelaskan cara client mendapatkan subdomain `nama.enjhine.xyz`, cara kerjanya, dan cara setting Cloudflare serta repo.

## Cara Kerja

```
Client minta subdomain (Issue GitHub)
        ↓
GitHub Action membuat folder clients/<nama>/ dan mencatat di clients.json
        ↓
Cloudflare Worker membaca nama subdomain dari hostname
        ↓
Jika terdaftar → tampilkan clients/<nama>/
Jika reserved → diteruskan ke situs utama
Jika belum terdaftar → halaman 404
```

Satu wildcard DNS (`*.enjhine.xyz`) dan satu Worker sudah cukup untuk semua client. Tidak perlu menambah DNS manual per client.

## Batasan Penting

- GitHub Pages hanya mendukung satu custom domain per repo dan tidak mendukung wildcard. Karena itu client diarahkan lewat Worker, bukan lewat custom domain GitHub Pages.
- Sertifikat SSL wildcard Cloudflare hanya mencakup satu tingkat (`*.enjhine.xyz`), tidak mencakup `a.b.enjhine.xyz`. Nama client harus satu tingkat.
- Nama yang sudah dipakai untuk layanan (app, cms, blog, shop, dll.) tidak bisa dipakai client. Daftarnya ada di `clients.json` bagian `reserved`.

## Setting Cloudflare (satu kali)

1. **Zona DNS:** pastikan `enjhine.xyz` aktif di Cloudflare.
2. **DNS record wildcard:**
   - Type: `CNAME`
   - Name: `*`
   - Target: `enjhine.github.io`
   - Proxy status: **Proxied** (awan oranye)
3. **Record existing tetap ada:** record untuk `app`, `cms`, `blog`, `shop`, `www`, dan lainnya harus tetap ada. Record spesifik menang atas wildcard, jadi layanan tersebut tidak akan terganggu.
4. **SSL/TLS:** atur mode ke **Full (strict)**.
5. **Worker:**
   - Buka Workers & Pages → Create → Worker.
   - Upload isi `worker/client-router.js`, atau gunakan Wrangler dengan `worker/wrangler.toml`:
     ```bash
     cd worker
     npx wrangler login
     npx wrangler deploy
     ```
   - Pastikan route `*.enjhine.xyz/*` terpasang di zona `enjhine.xyz`.
6. **Test:** buka `https://contoh.enjhine.xyz` setelah subdomain `contoh` dibuat.

Catatan: Proxy ke GitHub Pages dengan Cloudflare aktif. Jika muncul error SSL atau redirect loop, periksa mode SSL dan pastikan tidak ada aturan redirect ganda.

## Setting Repo

Struktur yang harus ada di `enjhine/enjhine.github.io`:

```
enjhine.github.io/
├── clients.json                      # registry subdomain (wajib)
├── clients/
│   ├── _template/index.html          # template awal client
│   └── <nama-client>/                # dibuat otomatis
├── worker/
│   ├── client-router.js              # kode Worker Cloudflare
│   └── wrangler.toml                 # konfigurasi deploy Worker
├── scripts/
│   ├── validate-subdomain.sh         # cek nama valid dan belum dipakai
│   ├── add-client.sh                 # buat folder dan registry
│   └── disable-client.sh             # nonaktifkan client
└── .github/
    ├── ISSUE_TEMPLATE/custom-domain.yml        # form request
    └── workflows/subdomain-request.yml         # otomatisasi
```

Catatan: `CNAME` file untuk custom domain GitHub Pages tetap ada jika repo juga dipakai untuk `enjhine.xyz`. Jangan hapus file itu.

### Dependensi

Script membutuhkan `jq` di runner dan di komputer lokal:

```bash
sudo apt install jq   # Ubuntu/Debian
brew install jq       # macOS
```

## Cara Client Mendapatkan Subdomain

1. Buka tab **Issues** → **New issue** → **Request subdomain enjhine.xyz**.
2. Isi nama subdomain, nama pemilik, dan email.
3. Action akan membuat folder dan mengaktifkan subdomain (beberapa menit).
4. Client bisa mengganti isi `clients/<nama>/index.html` dengan konten sendiri lewat pull request.

## Aturan Nama

- 3 sampai 30 karakter
- Huruf kecil, angka, dan tanda hubung
- Tidak boleh diawali atau diakhiri tanda hubung, dan tidak boleh ada dua tanda hubung berurutan
- Tidak boleh memakai nama di daftar `reserved`

## Operasional

Tambah client manual (lokal):
```bash
./scripts/add-client.sh toko-budi "Budi Santoso" budi@contoh.com
```

Nonaktifkan client:
```bash
./scripts/disable-client.sh toko-budi
```

Subdomain yang dinonaktifkan akan menampilkan halaman 404 tanpa menghapus file.

## Troubleshooting

| Gejala | Penyebab | Solusi |
|---|---|---|
| "Subdomain belum terdaftar" | Belum ada di `clients.json` atau status bukan `active` | Jalankan `add-client.sh` atau cek status |
| 503 | `clients.json` tidak bisa diakses | Pastikan repo public dan branch `main` |
| SSL error | Mode SSL bukan Full (strict) | Ubah di Cloudflare |
| Redirect loop | Proxy ganda | Pastikan Worker hanya di route `*.enjhine.xyz/*` |
