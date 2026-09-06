function getComputerChoice(){
    let values = ["rock", "paper", "scissors"];
    let randomValue = values[Math.floor(values.length * Math.random())];
    return randomValue;
}

let humanScore = 0;
let computerScore = 0;

let choiceScissors = document.getElementById("scissors");
let choicePaper = document.getElementById("paper");
let choiceRock = document.getElementById("rock");

let liveScoreHuman = document.getElementById("humanScore");
let liveScoreComp = document.getElementById("compScore");
let winner = document.getElementById("winner");

function playRound(humanChoice){
    let computerChoice = getComputerChoice();

    if (humanChoice === computerChoice){
        winner.innerText = "Tie!";
    }
    else if(humanChoice === "rock" && computerChoice === "paper"){
        computerScore++;
        liveScoreComp.innerText = `Computer Score: ${computerScore}`;
        winner.innerText = "Computer gets a point!";
    }
    else if(humanChoice === "paper" && computerChoice === "rock"){
        humanScore++;
        liveScoreHuman.innerText = `Your Score: ${humanScore}`;
        winner.innerText = "You get a point!";
    }
    else if(humanChoice === "paper" && computerChoice === "scissors"){
        computerScore++;
        liveScoreComp.innerText = `Computer Score: ${computerScore}`;
        winner.innerText = "Computer gets a point!";
    }
    else if(humanChoice === "scissors" && computerChoice === "paper"){
        humanScore++;
        liveScoreHuman.innerText = `Your Score: ${humanScore}`;
        winner.innerText = "You get a point!";
    }
    else if(humanChoice === "rock" && computerChoice === "scissors"){
        humanScore++;
        liveScoreHuman.innerText = `Your Score: ${humanScore}`;
        winner.innerText = "You get a point!";
    }
    else if(humanChoice === "scissors" && computerChoice === "rock"){
        computerScore++;
        liveScoreComp.innerText = `Computer Score: ${computerScore}`;
        winner.innerText = "Computer gets a point!";
    }

    winnerCheck();
}

function winnerCheck(){
    if(humanScore === 5 || computerScore === 5){
        choiceScissors.disabled = true;
        choiceRock.disabled = true;
        choicePaper.disabled = true;

        if(humanScore === 5){
            winner.innerText = "Congrats, You Win the Game!";
        }
        else if(computerScore === 5){
            winner.innerText = "Sorry, You Lose the Game!";
        }
    }
}

choiceScissors.addEventListener("click", function(){
    playRound("scissors");
});

choicePaper.addEventListener("click", function(){
    playRound("paper");
});

choiceRock.addEventListener("click", function(){
    playRound("rock");
});         