// harshad number or niven number
// it is a number which is divisible by sum of its own digits
// ex 18 = 1+8 = 9 now 18/9 = 2 --> no remainder

let num = 5;

console.log(harshadNumber(num));
function harshadNumber(n) {
  let sum = 0;
  let remainder;
  while (n != 0) {
    remainder = n % 10;

    console.log(remainder);
    sum = sum + remainder;
    n = Math.floor(n / 10);
  }

  if (n % sum === 0) {
    return "Its a harshad number";
  }
  return "Not a harshad number";
}
