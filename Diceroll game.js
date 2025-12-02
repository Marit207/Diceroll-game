"use strict";

const btnPlayer1 = document.querySelector(".btn-player1");
const btnPlayer2 = document.querySelector(".btn-player2");
const dice1 = document.querySelector(".dice1");
const dice2 = document.querySelector(".dice2");
let score1Text = document.querySelector(".score1");
let score2Text = document.querySelector(".score2");
const win = document.querySelector(".win");
let score1 = [];
let score2 = [];
const reset = document.querySelector(".reset");

dice1.src = "dice-6.png";
dice2.src = "dice-6.png";

btnPlayer1.addEventListener("click", function (e) {
  e.preventDefault();
  console.log("click");

  if (win.textContent === "player 2 wins!") btnPlayer2.disabled = true;

  const diceroll = Math.floor(Math.random() * 5) + 1;
  console.log(diceroll);
  score1.push(diceroll);
  dice1.src = `dice-${diceroll}.png`;
  console.log(score1);

  let totalScore = score1.reduce((acc, cur) => acc + cur, 0);
  console.log(totalScore);
  score1Text.textContent = `score: ${totalScore}`;
  if (totalScore >= 50) {
    win.textContent = "player 1 wins!";
    win.style.opacity = 100;
    btnPlayer1.disabled = true;
    btnPlayer2.disabled = true;
    return;
  }
});

btnPlayer2.addEventListener("click", function (e) {
  e.preventDefault();
  console.log("click");

  if (win.textContent === "player 1 wins!") btnPlayer1.disabled = true;

  const diceroll = Math.floor(Math.random() * 5) + 1;
  console.log(diceroll);
  score2.push(diceroll);
  dice2.src = `dice-${diceroll}.png`;
  console.log(score2);

  let totalScore = score2.reduce((acc, cur) => acc + cur, 0);
  console.log(totalScore);
  score2Text.textContent = `score: ${totalScore}`;

  if (totalScore >= 50) {
    win.textContent = "player 2 wins!";
    win.style.opacity = 100;
    btnPlayer2.disabled = true;
    btnPlayer1.disabled = true;
    return;
  }
});

reset.addEventListener("click", function (e) {
  console.log("click");
  e.preventDefault();
  score1Text.textContent = "score: 0";
  score2Text.textContent = "score: 0";
  score1 = [];
  score2 = [];
  dice1.src = "dice-6.png";
  dice2.src = "dice-6.png";
  win.style.opacity = 0;
  win.textContent = "";
  btnPlayer1.disabled = false;
  btnPlayer2.disabled = false;
});
