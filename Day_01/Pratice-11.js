// Print Only Numbers That Are Both Even and Perfect Squares

let n = 20;
let sqr = 1;

for (let i = 1; i < n + 1; i++) {
  sqr = i * i;
  if (i % 2 == 0 && sqr < n) {
    console.log(sqr);
  }
}
