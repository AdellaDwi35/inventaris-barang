function hitungStok(stokAwal, jumlah, tipe) {
  if (stokAwal - jumlah < 0) {
    return stokAwal;
  }
  return stokAwal - jumlah;
}