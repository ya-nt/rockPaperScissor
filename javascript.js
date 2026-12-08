function getRandomInt(max){
    return Math.floor(Math.random(0)*max);
}

function getComputerChoice(){
    return getRandomInt(3); // It will return 0 or 1 or 2 , 0 will be for Rock, 1 for Paper, 2 for Scissor;
}

function getHumanChoice(){
    let answer = 3;
    while(answer>2 || answer<0){
        answer = +(prompt("Enter your Choice\n: 0 for rock\n 1 for paper\n 2 for scissor\n"));
    }
    return answer;
}