//Create a function that will get computer choice

function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3);
  console.log(computerChoice);

  if (computerChoice === 0) {
    console.log("rock");
  } else if (computerChoice === 1) {
    console.log("paper");
  } else {
    console.log("scissors");
  }
}

getComputerChoice();

function getHumanChoice() {
  let humanChoice = prompt("Select your move 'rock', 'paper' or 'scissors'");
  console.log(humanChoice);
}

getHumanChoice();

let humanScore = 0;
let computerScore = 0;
console.log(humanScore, computerScore);
