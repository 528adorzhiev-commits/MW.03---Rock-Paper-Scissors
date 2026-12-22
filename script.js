let mineDepth = 0;
// Get username to use in site



let playerName = prompt("what is your name?");

if(playerName === "" || playerName === null){
    playerName = "The most unfamous person ever";
}

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";
document.getElementById('playerLabel').textContent = playerName;

//Set scoring vars
    let playerWins = 0
    let computerWins = 0;

//Func play round
function playRound(playerChoice){
    
    
    console.log('Player has picked: '+ playerChoice)


    //Get computerchoirce
    let randomNumber = Math.floor(Math.random() * 3);
    let computerChoice
    if (randomNumber === 0){computerChoice = 'rock';    
    }else if (randomNumber === 1){computerChoice = 'paper';
    } else {computerChoice = 'scissors';
    }
    console.log('Computer choice: ' + computerChoice)

//Show choices as images on screen
    document.getElementById('playerImg').src = "images/human_" + playerChoice.toLowerCase() + ".png";
    document.getElementById('computerImg').src = "images/robot_" + computerChoice + ".png";  
    
    let result = determineWinner(playerChoice.toLowerCase(), computerChoice);
document.getElementById("roundResult").textContent = result;

if (result === "You won!") playerWins++;
if (result === "The computer won!") computerWins++;

document.getElementById("playerScore").textContent = playerWins;
document.getElementById("computerScore").textContent = computerWins;
document.getElementById("playerLives").style.width = (3 - computerWins) * 40 + "px";
document.getElementById("computerLives").style.width = (3 - playerWins) * 40 + "px";

document.body.style.backgroundPositionY = (computerWins * 100 / 3) + "%";

if (playerWins === 3 || computerWins === 3) {
    document.getElementById("choiceButtons").classList.add("d-none");
    document.getElementById("winBanner").classList.remove("d-none");
}
}

const determineWinner = (playerChoice, computerChoice) => { if (playerChoice === computerChoice) {
    return 'The game is a tie!';
  }

  if (playerChoice === 'rock') {
    if (computerChoice === 'paper') {
      return 'The computer won!';
    } else {
      return 'You won!';
    }
  }

  if (playerChoice === 'paper') {
    if (computerChoice === 'scissors') {
      return 'The computer won!';
    } else {
      return 'You won!';
    }
  }

  if (playerChoice === 'scissors') {
    if (computerChoice === 'rock') {
      return 'The computer won!';
    } else {
      return 'You won!';
    }
  }
};




