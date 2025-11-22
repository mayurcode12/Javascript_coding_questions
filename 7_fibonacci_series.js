let num = 14;
let n1 = 0;
let n2 = 1;
let sum = 0;

for (let i = 2; i < num; i++) {
  sum = n1 + n2;
  console.log(sum);
  n1 = n2;
  n2 = sum;
}
