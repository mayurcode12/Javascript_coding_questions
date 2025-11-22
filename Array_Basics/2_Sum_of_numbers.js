function getSum(arr, index, len) {
  if (index === len - 1) {
    // if index becomes last index so len-1 gives last index of an arr
    return arr[index]; // return last element of an array
  }

  return arr[index] + getSum(arr, index + 1, len);
}

let num = [1, 2, 3];
let index = 0;
let size = num.length;
console.log(getSum(num, index, size));
