const KEY_BARANG = "inventaris_barang";
const KEY_RIWAYAT = "inventaris_riwayat";

function ambilBarang() {
  return JSON.parse(localStorage.getItem(KEY_BARANG)) || [];
}

function simpanBarang(daftar) {
  localStorage.setItem(KEY_BARANG, JSON.stringify(daftar));
}

function ambilRiwayat() {
  return JSON.parse(localStorage.getItem(KEY_RIWAYAT)) || [];
}

function catatRiwayat(barang, tipe, jumlah) {
  const riwayat = ambilRiwayat();
  riwayat.push({
    waktu: new Date().toLocaleString("id-ID"),
    kode: barang.kode,
    nama: barang.nama,
    tipe: tipe,
    jumlah: jumlah
  });
  localStorage.setItem(KEY_RIWAYAT, JSON.stringify(riwayat));
}

function tampilBarang() {
  const daftar = ambilBarang();

  const tbody = document.getElementById("isi-tabel-barang");
  tbody.innerHTML = "";
  daftar.forEach(function (b) {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td>" + b.kode + "</td><td>" + b.nama + "</td><td>" + b.stok + "</td>" +
    '<td><button onclick="hapusBarang(' + b.id + ')">Hapus</button></td>';
      const tbody = document.getElementById("isi-tabel-barang");
  tbody.innerHTML = "";
  daftar.forEach(function (b) {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td>" + b.kode + "</td><td>" + b.nama + "</td><td>" + b.stok + "</td>" +
    '<td><button onclick="hapusBarang(' + b.id + ')">Hapus</button></td>';
    tbody.appendChild(tr);
  });
  });

  document.querySelectorAll(".pilih-barang").forEach(function (sel) {
    sel.innerHTML = "";
    daftar.forEach(function (b) {
      const opt = document.createElement("option");
      opt.value = b.id;
      opt.textContent = b.kode + " - " + b.nama + " (stok " + b.stok + ")";
      sel.appendChild(opt);
    });
  });

  const tbodyRiwayat = document.getElementById("isi-tabel-riwayat");
  tbodyRiwayat.innerHTML = "";
  ambilRiwayat().forEach(function (r) {
    const tr = document.createElement("tr");
    tr.innerHTML = "<td>" + r.waktu + "</td><td>" + r.kode + "</td><td>" + r.nama +
      "</td><td>" + r.tipe + "</td><td>" + r.jumlah + "</td>";
    tbodyRiwayat.appendChild(tr);
  });
}

function hapusBarang(id) {
  if (!confirm("Hapus barang ini?")) return;
  const daftar = ambilBarang().filter(function (b) { return b.id !== id; });
  simpanBarang(daftar);
  tampilBarang();
}

function tambahBarang(e) {
  e.preventDefault();
  const kode = document.getElementById("barang-kode").value.trim();
  const nama = document.getElementById("barang-nama").value.trim();
  const stok = parseInt(document.getElementById("barang-stok").value, 10);

  const daftar = ambilBarang();
  if (daftar.some(function (b) { return b.kode === kode; })) {
    alert("Kode barang sudah dipakai");
    return;
  }
  daftar.push({ id: Date.now(), kode: kode, nama: nama, stok: stok });
  simpanBarang(daftar);
  e.target.reset();
  tampilBarang();
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("bagian-barang").innerHTML = `
    <h2>Data Barang</h2>
    <form id="form-barang">
      <input id="barang-kode" placeholder="Kode" required>
      <input id="barang-nama" placeholder="Nama barang" required>
      <input id="barang-stok" type="number" min="0" placeholder="Stok awal" required>
      <button type="submit">Tambah</button>
    </form>
    <table>
      <thead><tr><th>Kode</th><th>Nama</th><th>Stok</th><th>Aksi</th></tr></thead>
      <tbody id="isi-tabel-barang"></tbody>
    </table>`;

  document.getElementById("bagian-riwayat").innerHTML = `
    <h2>Riwayat Transaksi</h2>
    <table>
      <thead><tr><th>Waktu</th><th>Kode</th><th>Nama</th><th>Tipe</th><th>Jumlah</th></tr></thead>
      <tbody id="isi-tabel-riwayat"></tbody>
    </table>`;

  document.getElementById("form-barang").addEventListener("submit", tambahBarang);
  tampilBarang();
});