// A Number that can be represented as the sum of it's factors except the number itself is known as the Perfect Number.
let num = 12;
let sum = 0;
for (let i = 0; i < num; i++) {
  if (num % i == 0) {
    sum = sum + i;
  }
}
if (sum === num) {
  console.log("Perfect Number");
} else {
  console.log("Not a perfect number");
}
