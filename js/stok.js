function hitungStok(stokAwal, jumlah, tipe) {
  if (tipe === "masuk") {
    return stokAwal + jumlah;
  }
  if (tipe === "keluar") {
    if (stokAwal - jumlah < 0) {
      return stokAwal;
    }
    return stokAwal - jumlah;
  }
  return stokAwal;
}