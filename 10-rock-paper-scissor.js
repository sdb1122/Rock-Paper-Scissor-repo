let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  Tie: 0,
  lose: 0,
};

updateScoreElement();
/*
      if (!score) {
        score = {
          wins: 0,
          Tie: 0,
          lose: 0,
        };
      }
        */

console.log();

function playGame(playerMove) {
  const computerMove = pickComputerMove();

  let result = "";

  if (playerMove === "Scissors") {
    if (computerMove === "Rock") {
      result = "You lose .";
    } else if (computerMove === "Paper") {
      result = "You win .";
    } else if (computerMove === "Scissors") {
      result = "Tie .";
    }
  } else if (playerMove === "Rock") {
    if (computerMove === "Rock") {
      result = "Tie .";
    } else if (computerMove === "Paper") {
      result = "You lose .";
    } else if (computerMove === "Scissors") {
      result = "You win .";
    }
  } else if (playerMove === "Paper") {
    if (computerMove === "Rock") {
      result = "You win .";
    } else if (computerMove === "Paper") {
      result = "Tie .";
    } else if (computerMove === "Scissors") {
      result = "You lose .";
    }
  }

  if (result === "You win .") {
    score.wins += 1;
  } else if (result === "Tie .") {
    score.Tie += 1;
  } else if (result === "You lose .") {
    score.lose += 1;
  }

  localStorage.setItem("score", JSON.stringify(score));

  updateScoreElement();

  document.querySelector(".js-result").innerHTML = result;

  document.querySelector(".js-moves").innerHTML = ` You
      <img src="images/${playerMove}-emoji.png" class="move-icon">
      <img src="images/${computerMove}-emoji.png" class="move-icon"> 
      Computer`;

  //         alert(
  //           `You picked ${playerMove}. Computer picked ${computerMove}.${result}
  // Wins: ${score.wins}, Losses: ${score.lose}, Ties: ${score.Tie} `
  // );
}

function updateScoreElement() {
  document.querySelector(".js-score").innerHTML =
    `Wins: ${score.wins}, Losses: ${score.lose}, Ties: ${score.Tie} `;
}

function pickComputerMove() {
  const randomMove = Math.random();

  let computerMove = "";

  if (randomMove >= 0 && randomMove < 1 / 3) {
    computerMove = "Rock";
  } else if (randomMove >= 1 / 3 && randomMove < 2 / 3) {
    computerMove = "Paper";
  } else if (randomMove >= 2 / 3 && randomMove < 1) {
    computerMove = "Scissors";
  }

  return computerMove;
}
