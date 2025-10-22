// ADD A FUNCTION CALLED CALCULATE

// COLLECT FIRST NUMBER FROM USER

// COLLECT SECOND NUMBER FROM USER

// COLLECT OPERATION TO PERFORM (+,-,*,/) FROM USER

// CALL THE FUNCTION AND RETURN THE RESULT WITHIN AN ALERT


function calculate(x, y, operation) {
  // Use a switch statement to evaluate the operation
  switch (operation) {
    case 'add':
      return x + y;
    case 'subtract':
      return x - y;
    case 'multiply':
      return x * y;
    case 'divide':
      // Prevent division by zero
      if (y === 0) {
        return "Error: Division by zero is not allowed.";
      }
      return x / y;
    default:
      // Handle invalid operations
      return "Invalid operation. Please enter 'add', 'subtract', 'multiply', or 'divide'.";
  }
}

// Function to run the calculator with user interaction
function runCalculator() {
  let isValidOperation;

  // Use a do-while loop to prompt the user again if the operation is invalid
  do {
    // 1. Prompt the user for the first number and convert to a number
    const num1String = prompt("Enter the first number:");
    const num1 = parseFloat(num1String);

    // 2. Prompt the user for the second number and convert to a number
    const num2String = prompt("Enter the second number:");
    const num2 = parseFloat(num2String);

    // 3. Prompt the user for the operation and convert to lowercase for case-insensitivity
    const operation = prompt("Enter the operation (add, subtract, multiply, or divide):").toLowerCase();

    // 4. Pass the parameters to the calculate function and store the result
    const result = calculate(num1, num2, operation);

    // 5. Display the result of the calculation in an alert
    alert(result);

    // Check if the operation was valid. If the result is the error message for an
    // invalid operation, the loop will continue. Otherwise, it will end.
    isValidOperation = (result !== "Invalid operation. Please enter 'add', 'subtract', 'multiply', or 'divide'.");

  } while (!isValidOperation);
}

// Start the calculator application
runCalculator();