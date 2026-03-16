// let boxes = document.querySelectorAll(".box");
//  let resetBtn = document.querySelector("#reset-btn");
// let turn0 = true;


// const winPatterns =[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,5,8],
//     [3,4,5],
//     [6,7,8],
//     [2,4,6]
// ];

// boxes.forEach((box) =>{
//     box.addEventListener("click",() =>{
//         console.log("box was clicked");
//         if(turn0){
//             //played
//             box.innerText = "O";
//             turn0 = false;
//         }else {
//             box.innerText = "X";
//             turn0 = true;
//         }
//         box.disabled = true;
//         checkWinner();
//     });

// });
// const checkWinner = () => {
    
// }
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let turnO = true;
let count = 0;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [3,4,5],
    [6,7,8],
    [2,4,6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if(turnO){
            box.innerText = "O";
            turnO = false;
        }else{
            box.innerText = "X";
            turnO = true;
        }

        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        if(count === 9 && !isWinner){
            alert("Match Draw");
        }
    });
});

const checkWinner = () => {
    for(let pattern of winPatterns){

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
                alert("Winner is " + pos1);
                disableBoxes();
                return true;
            }
        }
    }
};

const disableBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};

const resetGame = () => {
    turnO = true;
    count = 0;

    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
};

resetBtn.addEventListener("click", resetGame);