//Create a function that will get computer choice

function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3); //generate numbers from 0 to 3( 3 is exclusive can go up to 2.99999999999999...) and Math.floor() round down so it generate only 0,1, 2
  console.log(computerChoice);
}

getComputerChoice();
