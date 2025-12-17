/*
  Calculate Electricity Bill

  Example Logic:

  * 0–100 units → ₹5 per unit
  * 101–200 units → ₹7 per unit
  * 201–300 units → ₹10 per unit
  * Above 300 units → ₹12 per unit
*/

const unit = 295;

let totalUnit = 0;
let totalBill = 0;
let sumOfTheBill = 0;
let sumOfTheBill2 = 0

if ((unit >= 0 && unit <= 100) || unit > 100) {
  if (unit > 100) {
    sumOfTheBill = 100 * 5;
  }
  totalBill = unit * 5;
} 
else if ((unit >= 101 && unit <= 200) || unit > 200) {
  if(unit > 200) {
    sumOfTheBill2 = sumOfTheBill + (100 * 7)
    totalUnit = unit - 200
  }
  totalBill = sumOfTheBill + (totalUnit * 7)
}
else if (unit >= 201 && unit <= 300) {
  if(unit > 300) {
    sumOfTheBill = sumOfTheBill + (100 * 12)
    totalUnit = unit - 300
  }
  totalBill = sumOfTheBill + (totalUnit * 10)
} 
else {
  totalBill = sumOfTheBill + (totalUnit * 12)
}

console.log(totalBill);
