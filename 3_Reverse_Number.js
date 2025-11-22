let num = 1234;
let reverse = 0;
let remains;
// remains = num % 10;
// console.log(rem);
while (num != 0) {
  remains = num % 10;
  console.log(`remains: ${remains}`);
  console.log(remains);
  reverse = reverse * 10 + remains;
  console.log(reverse);
  // console.log(remains);
  // console.log(reverse);
  
  num = Math.floor(num / 10); //reduce number by one digit
  console.log(num);
}
console.log(reverse);
