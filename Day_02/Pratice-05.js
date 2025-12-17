// Check if a Year is a Leap Year

const year = 2020;

if (year % 4 == 0) {
  console.log(`${year} is a Leap Year`);
}
else if (year % 100 !== 0) {
  console.log(`${year} is a Not a Leap Year`);
}
else if (year % 400 == 0) {
  console.log(`${year} is a Leap Year`);
}
else {
  console.log(`${year} is a Not Leap Year`);
}
