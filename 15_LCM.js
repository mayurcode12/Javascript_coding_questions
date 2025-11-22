// LCM = least common multiple
// multiple means the number which completely divide given number
// lcm of 7 and 3 is 21 it means 21 is completely divide by 3 and 7

let n1 = 7;
let n2 = 3;
let result = Math.max(n1, n2);
while (true) {
  //   console.log("hello");
  if (result % n1 === 0 && result % n2 === 0) {
    break;
  }
  result++;
}
console.log(result);

// LCM USING EUCLIDEAN FORMULA
// gcd(a,b)*lcm(a,b) = a*b;
// now lcm(a,b) = a*b/gcd(a,b);
console.log(gcdEucl(n1, n2));
console.log(`Lcm of ${n1},${n2} is :${lcm(n1, n2)}`);
function lcm(a, b) {
  console.log(gcdEucl);
  return (a * b) / gcdEucl(a, b);
}

// console.log(gcdEucl(n1, n2));

function gcdEucl(num1, num2) {
  while (num1 > 0 && num2 > 0) {
    if (num1 > num2) {
      num1 = num1 % num2;
    } else {
      num2 = num2 % num1;
    }
  }
  if (num1 === 0) {
    // console.log(num2);
    return num2;
  }
  //   console.log(num1);
  return num1;
}
