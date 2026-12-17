const myButton = document.querySelector('#myAction');

myButton.addEventListener('click', () => {
  const myP = document.querySelector('#myText');
  myP.textContent = "Er werd op mij geklikt.";
});