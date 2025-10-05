// Draw ka code likhna hain
const boxes = document.querySelectorAll(".box");
const msg_container = document.querySelector(".msg-container");
const msg = document.querySelector(".msg");
const resetBtn = document.querySelector(".re-btn");
const newBtn = document.querySelector(".new-btn");
let turnO = true; //player
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
const resetGame = () => {
  turnO = true;
  enableBtn();
  msg_container.classList.add("hide");
};
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "X";
      turnO = false;
    } else {
      box.innerText = "O";
      turnO = true;
    }
    box.disabled = true;
    checkWinner();
  });
});
const disableBtn = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};
const enableBtn = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};
const showWinner = (winner) => {
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msg_container.classList.remove("hide"); //removing the hide class
  disableBtn();
};
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let posv1 = boxes[pattern[0]].innerText;
    let posv2 = boxes[pattern[1]].innerText;
    let posv3 = boxes[pattern[2]].innerText;
    if (posv1 != "" && posv2 != "" && posv3 != "") {
      if (posv1 === posv2 && posv2 === posv3) {
        showWinner(posv1);
        return true;
      }
    }
  }
};
resetBtn.addEventListener("click", resetGame);
newBtn.addEventListener("click", resetGame)
