let soTienVay;

do {
  soTienVay = prompt("Nhập số tiền vay (USD): ");
} while (!(soTienVay > 100 && soTienVay < 1000));
let laiSuat = 0.05;
let soDu = soTienVay;
let nam = 1;

while (nam <= 10) {
  soDu = soDu * (1 + laiSuat);
  console.log("Năm " + nam + ": " + soDu.toFixed(2) + " USD");

  if (soDu >= soTienVay * 2) {
    console.log("Số dư đã vượt gấp đôi số tiền vay ban đầu!");
    break;
  }

  nam++;
}
