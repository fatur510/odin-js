function getComputerChoice(){
    let values = ["rock", "paper", "scissors"];
    let randomValue = values[Math.floor(values.length * Math.random())];
    return randomValue;
}

function getHumanChoice(){
    let input = prompt("Please choice: Rock, Paper, Or Scissors")
    return input;
}


function playGame(){

    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice){

    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice){
        console.log("Tie");
    }

    else if(humanChoice === "rock" && computerChoice === "paper"){
        computerScore++;
        console.log("You lose, paper beats rock");
    }

    else if(humanChoice === "paper" && computerChoice === "rock"){
        humanScore++;
        console.log("You win, paper beats rock");
    }

    else if(humanChoice === "paper" && computerChoice === "scissors"){
        computerScore++;
        console.log("You lose, scissors beats paper");
    }

    else if(humanChoice === "scissors" && computerChoice === "paper"){
        humanScore++;
        console.log("You win, scissors beats paper");
    }

    else if(humanChoice === "rock" && computerChoice === "scissors"){
        humanScore++;
        console.log("You win, rock beats scissors");
    }

    else if(humanChoice === "scissors" && computerChoice === "rock"){
        computerScore++;
        console.log("You lose, scissors beats rock");
    }
    }

    for(let i = 0; i < 5 ; i++ ){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }

    if(humanScore < computerScore){
        console.log(`You lose, your score ${humanScore}, the computer score ${computerScore}`);
    }

    else if(humanScore > computerScore){
        console.log(`You win, your score ${humanScore}, the computer score ${computerScore}`);
    }
}

playGame();