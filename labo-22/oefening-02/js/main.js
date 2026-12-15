const suits = ["♠", "♥", "♦", "♣"];
const values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

const initialDeck = [];
for (const suit of suits) {
    for (const value of values) {
        initialDeck.push({ suit, value });
    }
}

let deck = [...initialDeck];
let stack = [];

const drawButton = document.querySelector(".btn-draw");
const shuffleButton = document.querySelector(".btn-shuffle");
const resetButton = document.querySelector(".btn-reset");
const statusText = document.querySelector(".status");
const deckElement = document.querySelector(".deck");
const stackElement = document.querySelector(".stack");

function renderDeck() {
    deckElement.innerHTML = "";
    const backsToShow = Math.min(deck.length, 5);
    for (let i = 0; i < backsToShow; i++) {
        const cardBack = document.createElement("div");
        cardBack.classList.add("card-back");
        cardBack.style.top = `${i * 4}px`;
        cardBack.style.left = `${i * 4}px`;
        deckElement.appendChild(cardBack);
    }
}

function renderStack() {
    stackElement.innerHTML = "";
    if (stack.length === 0) {
        const message = document.createElement("p");
        message.classList.add("empty-message");
        message.textContent = "Nog geen kaarten getrokken.";
        stackElement.appendChild(message);
        return;
    }
    stack.forEach((card, index) => {
        const cardElement = document.createElement("div");
        cardElement.classList.add("card");
        const isRed = card.suit === "♥" || card.suit === "♦";
        cardElement.classList.add(isRed ? "card--red" : "card--black");
        cardElement.style.top = `${index * 30}px`;
        cardElement.textContent = `${card.value}${card.suit}`;
        stackElement.appendChild(cardElement);
    });
}

function render() {
    renderDeck();
    renderStack();
    statusText.textContent = `Kaarten in deck: ${deck.length} — getrokken: ${stack.length}`;
    drawButton.disabled = deck.length === 0;
}

drawButton.addEventListener("click", () => {
    stack.push(deck.shift());
    render();
});

shuffleButton.addEventListener("click", () => {
    deck.sort(() => Math.random() - 0.5);
    render();
});

resetButton.addEventListener("click", () => {
    deck = [...initialDeck];
    stack = [];
    render();
});

render();
