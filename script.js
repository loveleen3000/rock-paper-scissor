let userScore = 0;
let compScore = 0;
const choose = document.querySelectorAll(".choose")
const msg = document.querySelector("#message");
const Uscore=document.querySelector("#your");
const Coscore=document.querySelector("#comp")



const genComp = () => {
    const options = ["rock", "paper", "scissor"];
    const randomIdx = Math.floor(Math.random() * 3);
    return options[randomIdx];
}
const drawGame = () => {
    console.log("game was draw");
    msg.innerText = "Game was Draw! play again";
    msg.style.backgroundColor = "#023E8A"
};
const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        Uscore.innerText=userScore;
   
        msg.innerText = `you win your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green"
    } else {
        compScore++;
        Coscore.innerText=compScore
       
        msg.innerText = `you loss ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red"
    }
};
const playGame = (userChoice) => {
    console.log("user choice =", userChoice);
    const compChoice = genComp();
    console.log("comp choice=", compChoice);


    if (userChoice === compChoice) {
        drawGame()
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissor" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin ,userChoice,compChoice);
    }
}
choose.forEach((choose) => {
    console.log(choose)
    choose.addEventListener("click", () => {
        const userChoice = choose.getAttribute("id")

        playGame(userChoice)
    })
})




