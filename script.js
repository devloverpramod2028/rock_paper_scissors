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
