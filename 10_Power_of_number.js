// The power of a number means raising a base to an exponent.
// multiply given number by number itself with respect to power
// 3 power 2= 3^2

let base = 4;
let power = 3;
let ans = 1;

for (let i = 1; i <= power; i++) {
  ans = ans * base;
}
console.log(ans);
