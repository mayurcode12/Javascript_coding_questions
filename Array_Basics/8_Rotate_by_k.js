function roatateOne(arr1) {
  let temp = arr1[0];
  let n = arr1.length;
  for (let i = 1; i < n; i++) {
    arr1[i - 1] = arr1[i];
  }
  arr1[n - 1] = temp;
}

function rotate(arr, k) {
  console.log(k);
  let n = arr.length;
  k = k % n;
  if (k < 0) {
    k = k + n;
  }
  for (let i = 1; i <= k; i++) {
    roatateOne(arr);
  }
}

let nums = [1, 2, 3, 4, 5];
// roatateOne(nums);
let kvalue = 10;
rotate(nums, kvalue);
for (let i = 0; i < nums.length; i++) {
  console.log(nums[i]);
}
