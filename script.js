let playerName = prompt("what is your name?");

if(playerName === "" || playerName === null){
    playerName = "Timmy tuff knucles";
}

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";
document.getElementById('playerLabel').textContent = playerName;