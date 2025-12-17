// Print All Numbers Divisible by 3 and 5 up to N

let n = 30;

for (let i = 1; i < n + 1; i++) {
  if (i % 3 == 0 && i % 5 == 0) {
    console.log(i);
  }
}
