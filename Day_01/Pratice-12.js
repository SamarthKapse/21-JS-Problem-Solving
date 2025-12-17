// Challenge: Print Numbers from 1 to N in
// This Pattern → 1, 3, 6, 10, 15…
// (Each number is the running sum of all previous numbers.)

let n = 5;
let sum = 0;
for (let i = 1; i < n+1; i++) {
  sum = sum + i;
  console.log(sum);
}
