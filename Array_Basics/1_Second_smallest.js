function findSecondSmallest(numArr, n) {
  let first_smallest = numArr[0];

  for (let i = 0; i < n; i++) {
    if (numArr[i] < first_smallest) {
      first_smallest = numArr[i];
    }
  }

  // second smallest element
  let second_smallest = Number.MAX_VALUE;
  for (let i = 0; i < n; i++) {
    if (numArr[i] !== first_smallest && numArr[i] < second_smallest) {
      second_smallest = numArr[i];
    }
  }
  return second_smallest;
}
let arr = [23, 5, 6, 78, 9, 2, 1];
let nLength = arr.length;
console.log(findSecondSmallest(arr, nLength));
