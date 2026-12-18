(() => {
const cartelaDiv = document.querySelector('.cartela');
const gerarCartelaButton = document.querySelector('#gerar-cartela');

function generateCartela() {
    const numbers = generateNumbers();
    const cartelaData = shuffle(numbers.concat(new Array(6).fill(undefined)));
    while (!isValidCartela(cartelaData)) {
        shuffle(cartelaData);
    }
    
    cartelaDiv.replaceChildren();
    for (const current of cartelaData) {
        const div = document.createElement('div');
        if (current) {
            div.innerText = current.toString();
            div.addEventListener('click', handleClickDiv(div));
        }
        cartelaDiv.appendChild(div);
    }
}

function generateNumbers() {
    const numbers = new Set();
    while (numbers.size < 15) {
        const randomNumber = Math.floor(Math.random() * 90) + 1;
        if (!numbers.has(randomNumber)) {
            numbers.add(randomNumber);
        }
    }
    return [...numbers];
}

function isValidCartela(array) {
    for (let column = 0; column < 7; column++) {
        if (!array[column] && !array[column + 7] && !array[column + 14]) {
            return false;
        }
    }
    return true;
}

function shuffle(array) {
    const half = Math.floor(array.length / 2);
    for (let i = 0; i < half; i++) {
        const index = half + Math.floor(Math.random() * (array.length - half));
        const temp = array[i];
        array[i] = array[index];
        array[index] = temp;
    }
    return array;
}

function handleClickDiv(div) {
    return () => {
        div.setAttribute('active', ~~!+(div.getAttribute('active') || 0))
    }
}

gerarCartelaButton.addEventListener('click', generateCartela);
generateCartela();
})()