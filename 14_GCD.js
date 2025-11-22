// Highest common factor or greatest common divisor
let num1 = 3;
let num2 = 12;
let hcf = 1;
for (let i = 1; i <= num1 || i <= num2; i++) {
  if (num1 % i === 0 && num2 % i === 0) {
    hcf = i;
  }
}
console.log(`Greatest common divisor of ${num1} & ${num2} is: ${hcf}`);

// Using euclidean method
// in which gcd(n1,n2) = gcd(n1%n2,n2);
// console.log(gcdEquidean(num1, num2));
// function gcdEquidean(n1, n2) {
//   while (n1 > 0 && n2 > 0) {
//     if (n1 > n2) {
//       n1 = n1 % n2;
//     } else {
//       n2 = n2 % n1;
//     }
//   }
//   if (n1 === 0) {
//     return n2;
//   }

//   return n1;
// }
