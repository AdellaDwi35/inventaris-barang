function prosesMasuk(e) {
  e.preventDefault();
  const id = parseInt(document.getElementById("masuk-barang").value, 10);
  const jumlah = parseInt(document.getElementById("masuk-jumlah").value, 10);

  const daftar = ambilBarang();
  const barang = daftar.find(function (b) { return b.id === id; });
  if (!barang) {
    alert("Pilih barang terlebih dahulu");
    return;
  }

    const stokBaru = hitungStok(barang.stok, jumlah, "masuk");
  if (stokBaru === barang.stok) {
    alert("Jumlah harus lebih dari 0");
    return;
  }
  barang.stok = stokBaru;
  simpanBarang(daftar);
  catatRiwayat(barang, "masuk", jumlah);
  e.target.reset();
  tampilBarang();
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("bagian-masuk").innerHTML = `
    <h2>Barang Masuk</h2>
    <form id="form-masuk">
      <select id="masuk-barang" class="pilih-barang"></select>
      <input id="masuk-jumlah" type="number" placeholder="Jumlah" required>
      <button type="submit">Tambah Stok</button>
    </form>`;
  document.getElementById("form-masuk").addEventListener("submit", prosesMasuk);
  tampilBarang();
});