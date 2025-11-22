function reverseArray(arr, start, end) {
  let temp;
  while (start < end) {
    temp = arr[start];
    arr[start] = arr[end];
    arr[end] = temp;
    start++;
    end--;
  }
}

let num = [23, 67, 46, 8];
let s = 0;
let e = num.length - 1;
reverseArray(num, s, e);
// for (let n in num) {
//   console.log(n);
// }
for (let i = 0; i < num.length; i++) {
  console.log(num[i]);
}
