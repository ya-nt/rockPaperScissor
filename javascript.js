function getRandomInt(max){
    return Math.floor(Math.random()*max);
}

function getComputerChoice(){
    return getRandomInt(3); // It will return 0 or 1 or 2 , 0 will be for Rock, 1 for Paper, 2 for Scissor;
}

function getHumanChoice(){
    let answer = 3;
    while(answer>2 || answer<0){
        answer = +(prompt("Enter your Choice:\n 0 for rock\n 1 for paper\n 2 for scissor\n"));
    }
    return answer;
}
let humanScore=0,computerScore=0;
function playRound(){
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    if (humanChoice==computerChoice){
        // tie
        humanScore++;
        computerScore++;
        console.log("Tie for this round");
    }
    else if (humanChoice==0 && computerChoice==1){
        computerScore++;
        console.log("You Lose this round Computer wins!");
    }
    else if (humanChoice==0 && computerChoice==2){
        humanScore++;
        console.log("You won this round Computer loses!");
    }
    else if (humanChoice==1 && computerChoice==0){
        humanScore++;
        console.log("You won this round Computer loses!");
    }
    else if (humanChoice==1 && computerChoice==2){
        computerScore++;
        console.log("You Lose this round Computer wins!");
    }
    else if (humanChoice==2 && computerChoice==0){
        computerScore++;
        console.log("You Lose this round Computer wins!");
    }
    else if (humanChoice==2 && computerChoice==1){
        humanScore++;
        console.log("You won this round Computer loses!");
    }
    return;
}

function playGame(){
    for (let i=0;i<5;i++){
        playRound();
        console.log(`Your Score: ${humanScore}\nComputer Score: ${computerScore}`);
    }

    if (humanScore>computerScore){
        console.log("Congrats you won the game!");
    }
    else if (humanScore<computerScore){
        console.log("You Lose!");
    }
    else {
        console.log("Tie");
    }
}