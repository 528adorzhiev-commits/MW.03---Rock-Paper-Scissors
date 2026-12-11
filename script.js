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
    document.getElementById('playerImg').src = "images/" + playerChoice + ".svg";   
    document.getElementById('computerImg').src = "images/" + computerChoice + ".svg";   

}






