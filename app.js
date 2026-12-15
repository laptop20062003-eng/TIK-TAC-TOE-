let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerX, playerO
let count = 0;
let isWinner = false;

const sound = new Audio('./clicksound.mp3');

const winSound = new Audio('./winnersound.mp3');

const gameoversound = new Audio('./oversound.mp3')



const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
]

const resetGame = () => {
        turnO = true;
        count = 0;
     enabledBoxes();
          msgContainer.classList.add("hide");
     };

boxes.forEach( (box) => {
    box.addEventListener("click", () => {
        console.log("box was clicked");
        sound.play();
        if(turnO) { //playerO
            box.innerText = "O";
            turnO = false;
        }     else { //playerX
            box.innerText = "X";
            turnO = true;
        }  
        box.disabled = true;
        count++;

        checkWinner();
    });
    });

    const disabledBoxes = () => {
        for(let box of boxes) {
            box.disabled = true;
        }
    };

    const enabledBoxes = () => {
        for(let box of boxes) {
            box.disabled = false;
            box.innerText = "";
        }
    };
    
    const showWinner = (winner) => {
        msg.innerText = `Congratulations, winner is ${winner}`;
        msgContainer.classList.remove("hide");
        disabledBoxes();
        winSound.play();
    };

    const gameDraw = () => {
        msg.innerText = "Match Draw";
        msgContainer.classList.remove("hide");
        disabledBoxes();
        gameoversound.play();
    };

    const checkWinner = () => {
        let isWinner = false;
        for(let pattern of winpatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if(pos1Val === pos2Val && pos2Val === pos3Val) {
                isWinner = true;
                console.log("winner", pos1Val);
                showWinner(pos1Val);
                return; // Winner found, no need to check further

            }
        }
        }
        if (!isWinner && count === 9) {
            gameDraw();
        }
    };

    newBtn.addEventListener("click", resetGame);
   resetBtn.addEventListener("click", resetGame); 

