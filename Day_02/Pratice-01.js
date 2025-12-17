/*
1. **Find the Maximum of Three Numbers**

   * Input: `10 20 5`
   * Output: `20`
*/


// Simple Logic 

let a = 95;
let b = 20;
let c = 195;

if (a > b && a > c) {
  // console.log(a);
} else if (b > a && b > c) {
  // console.log(b);
} else {
  // console.log(c);
}


// Array

let Number = [10,-12,-30]
let i=0
let maxNumber = Number[0]
while(i<Number.length) {
  if(Number[i] > maxNumber) {
    maxNumber = Number[i]
  }
  i++
}

// console.log(maxNumber)


function maxNum(a,b,c) {
  // console.log(a,b,c)
  if(a >= b && a >= c) return a
  else if(b >= c) return b
  else return c
}

console.log(maxNum(13,13,11))