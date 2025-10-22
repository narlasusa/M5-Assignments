//STEP 1

function halfNumber(num) {
// Calculate half of the number
const result = num / 2;

// Log the result in the specified string format
// console.log(`Half of ${num} is ${result}.`);
alert(`Half of ${num} is ${result}.`);

// Return the result
return result;
}

// Example usage:
const halfOfTen = halfNumber(10);
// Expected output: "Half of 10 is 5."

const halfOfFive = halfNumber(5);
// Expected output: "Half of 5 is 2.5.
//STEP 2
function squareNumber(num) {
// Calculate the square of the number
const result = num * num;

// Log the result in the specified string format
// console.log(`The result of squaring the number ${num} is ${result}.`);
alert(`The result of squaring the number ${num} is ${result}.`);

// Return the result
return result;
}

// Example usage:
const threeSquared = squareNumber(3);
// Expected output: "The result of squaring the number 3 is 9."

const sevenSquared = squareNumber(7);
// Expected output: "The result of squa
//STEP 3
function percentOf(num1, num2) {
// Calculate the percentage
// Formula: (part / whole) * 100
const result = (num1 / num2) * 100;

// Log the result in the specified string format
// console.log(`${num1} is ${result}% of ${num2}.`);
alert(`${num1} is ${result}% of ${num2}.`);

// Return the result
return result;
}

// Example usage:
const twentyPercent = percentOf(2, 10);
// Expected output: "2 is 20% of 10."

const fiftyPercent = percentOf(4, 8);
// Expected output: "4 is 50% of 8."

const seventyFivePercent = percentOf(3, 4);
// Expected output: "3 is 75% of 4."
//STEP 4
function findModulus(num1, num2) {
// Calculate the modulus using the % operator
const result = num1 % num2;

// Log the result in the specified string format
// console.log(`${result} is the modulus of ${num1} and ${num2}.`);
alert(`${result} is the modulus of ${num1} and ${num2}.`);

// Return the result
return result;
}

// Example usage:
const modulusResult1 = findModulus(10, 4);
// Expected output: "2 is the modulus of 10 and 4."

const modulusResult2 = findModulus(15, 5);
// Expected output: "0 is th