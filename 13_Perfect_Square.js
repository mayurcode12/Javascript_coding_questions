let num = 25;
console.log(perfectSquare(num));
function perfectSquare(n) {
  for (let i = 0; i * i <= num; i++) {
    if (i * i == num) {
      return true;
    }
  }
  return false;
}
