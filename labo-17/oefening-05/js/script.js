const list = document.querySelector("#list");

// een nieuw item vooraan toevoegen met insertAdjacentElement
const firstItem = document.createElement("li");
firstItem.textContent = "Nieuw bovenaan";

list.insertAdjacentElement("afterbegin", firstItem);

// en een nieuw item achteraan toevoegen met appendChild
const lastItem = document.createElement("li");
lastItem.textContent = "Nieuw onderaan";

list.appendChild(lastItem);

