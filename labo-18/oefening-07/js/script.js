const totalButtons = 100;
const correctCount = 3;

const buttonGrid = document.querySelector('#buttonGrid');
const statusElement = document.querySelector('#status');

// Kies 3 willekeurige "juiste" knoppen
const correctNumbers = [];
while (correctNumbers.length < correctCount) {
    const number = Math.floor(Math.random() * totalButtons) + 1;
    // check als de knop al in de lijst staat, zo niet, voeg toe
    if (!correctNumbers.includes(number)) {
        correctNumbers.push(number);
    }
}

console.log('HINT: De juiste knoppen zijn:', correctNumbers.join(', '));

let found = 0;

for (let i = 1; i <= totalButtons; i++) {
    const button = document.createElement('button');
    button.textContent = i;

    button.addEventListener('click', () => {
        if (button.disabled) {
            return
        }

        if (correctNumbers.includes(i)) {
            button.disabled = true;
            button.classList.add('found');
            found++;

            if (found === correctCount) {
                statusElement.textContent = 'Gefeliciteerd! Je hebt alle 3 juiste knoppen gevonden!';
            } else {
                statusElement.textContent = `Goed! Nog ${correctCount - found} te gaan.`;
            }
        } else {
            button.disabled = true;
            button.classList.add('miss');
        }
    });

    buttonGrid.appendChild(button);
}
