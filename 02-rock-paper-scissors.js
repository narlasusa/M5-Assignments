function playRockPaperScissors() {
  // 1. User makes a choice using the `prompt()` method.
  let userChoice;
  let isValidInput = false;

  // Use a `do...while` loop to handle invalid user input and repeat the prompt.
  do {
    userChoice = prompt("Choose rock, paper, or scissors:");

    // Handle user canceling the prompt
    if (userChoice === null) {
      alert("Game canceled. Goodbye!");
      return; // Exit the function
    }

    // Convert user input to lowercase for case-insensitive matching.
    userChoice = userChoice.toLowerCase();

    // Check for valid input
    if (userChoice === "rock" || userChoice === "paper" || userChoice === "scissors") {
      isValidInput = true;
    } else {
      alert("Invalid choice! Please enter either rock, paper, or scissors.");
    }
  } while (!isValidInput);

  // 2. Computer makes a choice.
  // Generate a random number between 0 and 2.
  const randomNumber = Math.floor(Math.random() * 3);
  let computerChoice;

  // Assign a string value based on the random number.
  switch (randomNumber) {
    case 0:
      computerChoice = "rock";
      break;
    case 1:
      computerChoice = "paper";
      break;
    case 2:
      computerChoice = "scissors";
      break;
  }

  // Announce the choices
  alert(`You chose: ${userChoice}\nComputer chose: ${computerChoice}`);

  // 3. A conditional that determines who wins.
  let resultMessage = "";

  // Handle a tie
  if (userChoice === computerChoice) {
    resultMessage = "It's a tie!";
  } 
  // Handle user's winning scenarios
  else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    resultMessage = "You win!";
  } 
  // Handle all other cases (computer wins)
  else {
    resultMessage = "Computer wins!";
  }

  // Display the result using an `alert()` box.
  alert(resultMessage);
}

// Call the function to start the game
playRockPaperScissors();
