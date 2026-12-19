const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const guessForm = document.querySelector("#guess-form");
if (guessForm) {
  const guessInput = document.querySelector("#guess");
  const gameMessage = document.querySelector("#game-message");
  const restartButton = document.querySelector("#restart-game");

  let targetNumber;
  let attempts;

  function startGame() {
    targetNumber = Math.floor(Math.random() * 20) + 1;
    attempts = 0;
    guessInput.value = "";
    guessInput.disabled = false;
    guessForm.querySelector("button").disabled = false;
    gameMessage.textContent = "Du hast 6 Versuche.";
  }

  guessForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const guess = Number(guessInput.value);
    if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
      gameMessage.textContent = "Gib eine ganze Zahl von 1 bis 20 ein.";
      return;
    }

    attempts += 1;
    const remainingAttempts = 6 - attempts;

    if (guess === targetNumber) {
      gameMessage.textContent = `Richtig! Du hast die Zahl in ${attempts} ${
        attempts === 1 ? "Versuch" : "Versuchen"
      } erraten.`;
      guessInput.disabled = true;
      guessForm.querySelector("button").disabled = true;
      return;
    }

    if (remainingAttempts === 0) {
      gameMessage.textContent = `Leider vorbei! Die Zahl war ${targetNumber}.`;
      guessInput.disabled = true;
      guessForm.querySelector("button").disabled = true;
      return;
    }

    const hint = guess < targetNumber ? "größer" : "kleiner";
    gameMessage.textContent = `Die Zahl ist ${hint}. Noch ${
      remainingAttempts === 1 ? "1 Versuch" : `${remainingAttempts} Versuche`
    }.`;
    guessInput.select();
  });

  restartButton.addEventListener("click", () => {
    startGame();
    guessInput.focus();
  });

  startGame();
}
