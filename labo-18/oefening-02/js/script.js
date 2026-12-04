const myButton = document.querySelector('#myAction');

myButton.addEventListener('click', function (e) {
  const myP = document.querySelector('#myText');
  myP.textContent = "Er werd op mij geklikt.";
});