// Find the Sum of All Odd Numbers up to N

let n = 10;
let sum = 0;
for (let i = 1; i < n + 1; i++) {
  if (i % 2 != 0) {
    sum = sum + i;
  }
}

console.log(sum);