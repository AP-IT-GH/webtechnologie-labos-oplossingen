// deel a: de tekst van de alinea uitlezen
let paragraphEl = document.querySelector('p');

console.log(paragraphEl.textContent);

// deel b: de tekst van de titel vervangen
let newText = 'Welkom op onze website';
let titleEl = document.querySelector('#title');

titleEl.textContent = newText;
