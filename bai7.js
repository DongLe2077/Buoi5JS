for (let n = 2; n <= 100; n++) {
  let laSoNguyenTo = true;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      laSoNguyenTo = false;
      break;
    }
  }
  if (laSoNguyenTo) {
    console.log(n);
  }
}
