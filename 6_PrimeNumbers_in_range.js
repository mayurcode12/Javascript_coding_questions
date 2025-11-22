let low = 1;
let high = 23;
let mathsqrt = Math.sqrt(high);
console.log(`mathsqrt${mathsqrt}`);
for (let i = low; i <= high; i++) {
  //   console.log("hello");

  if (isPrime(i)) {
    console.log(`${i} is a prime number`);
  }
}

function isPrime(num) {
  //   console.log("function run");
  if (num < 2) {
    return false;
  }

  // checking the number of divisors b/w 1 and the number n-1
  //   it shows that excluding 1 and number itself other numbers also divide
  // this number comoletely or not
  for (let i = 2; i < num; i++) {
    if (num % i == 0) {
      return false;
    }
  }

  return true;
}
