function pallindromeString(str) {
  const length = str.length;
  console.log(length);
  let half = length / 2;
  console.log(half);
  // Running for loop from 0 to half of the string to check
  // the remaining half because pallindrome has the same half
  for (let i = 0; i < length / 2; i++) {
    console.log(i);
    // applying one condition to check the whether the first
    // and last element is same or not
    // if not then return not a pallindrome
    // else return pallindrome
    if (str[i] !== str[length - 1 - i]) {
      return "Not a pallindrome";
    }
  }
  return "Its a pallindrome";
}

let str1 = "nayan";
console.log(pallindromeString(str1));
