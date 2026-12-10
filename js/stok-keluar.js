function prosesKeluar(e) {
  e.preventDefault();
  const id = parseInt(document.getElementById("keluar-barang").value, 10);
  const jumlah = parseInt(document.getElementById("keluar-jumlah").value, 10);

  const daftar = ambilBarang();
  const barang = daftar.find(function (b) { return b.id === id; });
  if (!barang) {
    alert("Pilih barang terlebih dahulu");
    return;
  }

  const stokBaru = hitungStok(barang.stok, jumlah, "keluar");
  if (stokBaru === barang.stok) {
    alert("Stok tidak cukup atau jumlah tidak valid");
    return;
  }

  barang.stok = stokBaru;
  simpanBarang(daftar);
  catatRiwayat(barang, "keluar", jumlah);
  e.target.reset();
  tampilBarang();
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("bagian-keluar").innerHTML = `
    <h2>Barang Keluar</h2>
    <form id="form-keluar">
      <select id="keluar-barang" class="pilih-barang"></select>
      <input id="keluar-jumlah" type="number" placeholder="Jumlah" required>
      <button type="submit">Kurangi Stok</button>
    </form>`;
  document.getElementById("form-keluar").addEventListener("submit", prosesKeluar);
  tampilBarang();
});