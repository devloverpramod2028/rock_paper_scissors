//Create a function that will get computer choice

function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3);

  if (computerChoice === 0) {
    return "rock";
  } else if (computerChoice === 1) {
    return "paper";
  } else {
    return "scissors";
  }
}

function getHumanChoice() {
  let userChoice = prompt("Select your move 'rock', 'paper' or 'scissors'");
  userChoice = userChoice.toLowerCase();
  return userChoice;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      console.log(`It's a tie! You both chose ${humanChoice} 🤝`);
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;
      console.log(
        `You win! ${humanChoice} beats ${computerChoice}. Great move! 🎉`,
      );
    } else {
      computerScore++;
      console.log(
        `Computer wins! ${computerChoice} beats ${humanChoice}. Try again! 🤖`,
      );
    }
  }
  for (let i = 1; i <= 5; i++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }
  console.log("================ GAME OVER =================");
  console.log("🏆 FINAL SCORE");
  console.log(`You: ${humanScore}`);
  console.log(`Computer: ${computerScore}`);

  if (humanScore === computerScore) {
    console.log(
      "🤝 WHAT A BATTLE! IT'S A PERFECT DRAW! BOTH PLAYERS ARE CHAMPIONS!",
    );
  } else if (humanScore > computerScore) {
    console.log("🏆 CONGRATULATIONS! YOU ARE THE CHAMPION! 🎉");
  } else {
    console.log(
      "🤖 GAME OVER! THE COMPUTER TAKES THE CROWN! Better luck next time!",
    );
  }
}

playGame();
