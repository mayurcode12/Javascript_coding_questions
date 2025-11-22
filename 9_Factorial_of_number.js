let num = 12;
let factorial = 1;
console.log(factorialNumber(num));
// for (let i = 1; i <= num; i++) {
//   factorial *= i;
//   console.log(factorial);
// }

// Using recusrive method
function factorialNumber(num) {
  if (num == 0 || num == 1) {
    return 1; // factorial of 1 and 0 is 1
  } else {
    return num * factorialNumber(num - 1);
  }
}
