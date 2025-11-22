// suppose arr = [2,3,5,7,1,8,6] missing number  is 4 from range 1 to 8

let arr = [2, 3, 5, 7, 1, 8, 6];
let n = arr.length + 1; //+1 because it gives space to that missing element
let sum = (n * (n + 1)) / 2;
console.log(`sum: ${sum}`);
// algorithm
// 1--> substract each element with sum
for (let i = 0; i < n - 1; i++) {
  sum = sum - arr[i];
  console.log(sum);
}
console.log(sum);
