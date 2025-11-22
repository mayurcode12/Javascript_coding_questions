let num = 12;
checkPrimeN(num);
function checkPrimeN(n) {
  let count = 0;
  // if number is 1,0 and negative then its not a prime number
  if (n < 2) {
    console.log("Not a prime number");
  }

  // finding divisor for n number if the count exceed more than 2 then its not a prime number

  for (let i = 1; i <= n; i++) {
    if (n % i == 0) {
      count = count + 1;
    }
  }
  if (count > 2) {
    console.log("Not a prime number");
  } else {
    console.log("Its a prime number");
  }
}
