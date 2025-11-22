let num = 1200510;
// convert into string
let str = num.toString();
console.log(str[1]);

let len = str.length;
console.log(len);
let str1 = "";

for (let i = 0; i < len; i++) {
  if (str[i] === "0") {
    str1 = str1 + "1";
  } else {
    str1 = str1 + str[i];
  }
}
console.log(str1);
