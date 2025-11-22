let num = 100;
let arr = [];
// for (let i = 1; i <= num; i++) {
//   //   console.log(i);
//   if (num % i == 0) {
//     arr.push(i);
//   }
// }

// Another method in which we run loop from 1 to n/2
// because we know the any number is divisible by its half number after that every number
// does not divide that number completely
for (let i = 0; i <= num / 2; i++) {
  if (num % i == 0) {
    arr.push(i);
  }
}
arr.push(num);

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}
