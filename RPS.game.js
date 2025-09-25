let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

// Random computer choice
const genComputerChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

// Get result
const getResult = (user, comp) => {
  if (user === comp) return "draw";
  if (
    (user === "rock" && comp === "scissors") ||
    (user === "paper" && comp === "rock") ||
    (user === "scissors" && comp === "paper")
  ) {
    return "win";
  } else {
    return "lose";
  }
};

// Show result
const showWinner = (result, userChoice, compChoice) => {
  if (result === "win") {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `🎉 You win! ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else if (result === "lose") {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `😞 You lose! ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "red";
  } else {
    msg.innerText = `🤝 It's a draw! You both chose ${userChoice}`;
    msg.style.backgroundColor = "gray";
  }
};

// Main game function
const playGame = (userChoice) => {
  const compChoice = genComputerChoice();
  const result = getResult(userChoice, compChoice);
  showWinner(result, userChoice, compChoice);
};

// Click event on choices
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
const playAgainBtn = document.querySelector("#play-again-btn");
const resetBtn = document.querySelector("#reset-btn");

playAgainBtn.addEventListener("click", () => {
  msg.innerText = "Play Your Move";
  msg.style.backgroundColor = "black";
});

resetBtn.addEventListener("click", () => {
  userScore = 0;
  compScore = 0;
  userScorePara.innerText = userScore;
  compScorePara.innerText = compScore;
  msg.innerText = "Play Your Move";
  msg.style.backgroundColor = "black";
});

