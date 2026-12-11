# Dokumentasi Konfigurasi

| Parameter   | Development     | Testing         | Production      |
|-------------|-----------------|-----------------|-----------------|
| env         | development     | testing         | production      |
| debug       | true            | true            | false           |
| storageKey  | inventaris_dev  | inventaris_test | inventaris_prod |
| stokMinimum | 0               | 0               | 0               |

## Cara berganti lingkungan
Ubah baris script config di `index.html` ke file config yang diinginkan.
Halaman pengujian `tests/test.html` memakai `config.testing.js`.

## .gitignore
- node_modules/ : dependensi yang bisa diinstal ulang
- .env, .env.* : tempat menyimpan rahasia, tidak boleh masuk repository
- config/*.local.js : konfigurasi lokal pribadi
- .vscode/, .DS_Store, *.log : pengaturan editor, file sistem, dan log

## Riwayat perubahan konfigurasi
- Menambah tiga file config (development, testing, production).
- storageKey dipisah per lingkungan agar data tidak tercampur.
- Debug dimatikan di production.
- Tidak ada password atau API key asli di repository ini.