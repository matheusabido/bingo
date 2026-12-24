(() => {
  const numberContainerDiv = document.querySelector(".number-container");
  const startGameButton = document.querySelector("#iniciar-jogo");
  const sortearButton = document.querySelector("#sortear");
  const pastNumbersElement = document.querySelector("#past-numbers");

  const numbersInput = document.querySelector("#numbers");
  const speedInput = document.querySelector("#speed");

  let availableNumbers;
  let pickedNumbers;
  let sorteando = false;

  function initGame() {
    availableNumbers = new Array(90).fill(0).map((_, i) => i + 1);
    pickedNumbers = [];
    pastNumbersElement.innerText = "";
  }

  function sortear() {
    if (sorteando) return;
    if (availableNumbers.length === 0) {
      alert("Acabaram os numeros!!!");
      return;
    }
    sorteando = true;
    const otherRandomNumbers = new Array(Number(numbersInput.value))
      .fill(0)
      .map(
        () =>
          availableNumbers[Math.floor(Math.random() * availableNumbers.length)],
      );
    const randomIndex = Math.floor(Math.random() * availableNumbers.length);
    const randomNumber = availableNumbers.splice(randomIndex, 1);

    numberContainerDiv.replaceChildren();
    for (let i = 0; i < otherRandomNumbers.length + 1; i++) {
      const numberElement = document.createElement("p");
      numberElement.classList.add("number");
      numberElement.style.top = `${i * 6 + 1}rem`;

      numberElement.innerText =
        i === otherRandomNumbers.length ? randomNumber : otherRandomNumbers[i];
      numberContainerDiv.appendChild(numberElement);
    }
    requestAnimationFrame(animateNumbers);
  }

  function animateNumbers() {
    if (numberContainerDiv.children.length <= 1) {
      if (numberContainerDiv.children.length === 1) {
        numberContainerDiv.children[0].style.top = "1rem";
        if (pastNumbersElement.innerText) {
          const numbers = pastNumbersElement.innerText.split(",");
          numbers.push(numberContainerDiv.children[0].innerText);
          pastNumbersElement.innerText = numbers
            .sort((a, b) => Number(a) - Number(b))
            .join(", ");
        } else {
          pastNumbersElement.innerText = numberContainerDiv.innerText;
        }
      }
      sorteando = false;
      return;
    }

    for (const child of numberContainerDiv.children) {
      const offset = Number(child.style.top.split("rem")[0]);
      child.style.top = `${offset - (0.75 * speedInput.value) / 100}rem`;
      if (offset < -5) {
        child.remove();
      }
    }
    requestAnimationFrame(animateNumbers);
  }

  initGame();
  startGameButton.addEventListener("click", initGame);
  sortearButton.addEventListener("click", sortear);
})();
