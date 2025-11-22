function findDuplicate(nums) {
  let slow = nums[0];
  let fast = nums[0];
  do {
    slow = nums[slow]; // update with one step
    fast = nums[nums[fast]]; // update with 2 steps
  } while (slow != fast);

  slow = nums[0];
  while (slow != fast) {
    slow = nums[slow];
    fast = nums[fast];
  }
  return slow;
}

let arr = [2, 6, 4, 1, 3, 1, 5, 7];
console.log(arr.length);
console.log(findDuplicate(arr));
