// Check if a Number is Positive, Negative, or Zero

let number = 10;

if (number > 0) {
  // console.log(`${number} is Positive`)
} else if (number == 0) {
  // console.log(`Number is Zero`)
} else {
  // console.log(`${number} is Negative`)
}

function checkNumber(number) {
  if(number > 0) return "Number is Positive"
  else if(number == 0) return "Number is Zero"
  else return "Number is Negative"
}

console.log(checkNumber(10));
