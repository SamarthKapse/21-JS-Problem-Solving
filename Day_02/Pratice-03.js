/*
  Calculate Electricity Bill

  Example Logic:

  * 0–100 units → ₹5 per unit
  * 101–200 units → ₹7 per unit
  * 201–300 units → ₹10 per unit
  * Above 300 units → ₹12 per unit
*/

const unit = 230;

let totalUnit = 0;
let totalBill = 0;
let sumOfTheBill = 0;

if ((unit >= 0 && unit <= 100) || unit > 100) {
  totalBill = unit * 5;
  totalUnit = unit - 100;
} 
else if ((unit >= 101 && unit <= 200) || unit > 200) {
  sumOfTheBill = 100 * 5;
  totalBill = sumOfTheBill + totalUnit * 7;
  sumOfTheBill = sumOfTheBill + 100 * 7;
  totalUnit = unit - 200;
} 
else if (unit >= 201 && unit <= 300) {
  sumOfTheBill = 100 * 7;
  totalBill = sumOfTheBill + totalUnit * 10;
  sumOfTheBill = sumOfTheBill + 100 * 12;
} 
else {
  totalBill = sumOfTheBill + totalUnit * 12;
}

console.log(totalBill);
