let phieuBau = [
  { ungCuVien: "A", soPhieu: 50 },
  { ungCuVien: "B", soPhieu: 30 },
  { ungCuVien: "C", soPhieu: 60 },
  { ungCuVien: "D", soPhieu: 20 },
];
let tongPhieu = 0;
for (let phieu of phieuBau) {
  tongPhieu += phieu.soPhieu;
}
console.log("Tổng số phiếu:", tongPhieu);
for (let i in phieuBau) {
  console.log(
    "Ứng cử viên " + phieuBau[i].ungCuVien +
      " nhận được " + phieuBau[i].soPhieu +" phiếu" );
}
