function checkPallindrome(num) {
  let original = num;
  let reverse = 0;
  let remains;
  while (num != 0) {
    remains = num % 10;
    reverse = reverse * 10 + remains;
    num = Math.floor(num / 10);
  }
  return original === reverse;
}
let n = 1212;
if (checkPallindrome(n)) {
  console.log(`${n}: is a pallindrome`);
} else {
  console.log(`${n}: is not a pallindrome`);
}
