const showMessage = (list, text) => {
    const listItem = document.createElement("li");
    listItem.textContent = text;
    list.appendChild(listItem);
};

const searchCocktails = async () => {
    const searchTerm = document.querySelector("#searchInput").value;
    const cocktailList = document.querySelector("#cocktailList");
    cocktailList.textContent = "";

    try {
        const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchTerm}`);

        if (!response.ok) {
            throw new Error(`Request mislukt met status ${response.status}`);
        }

        const data = await response.json();

        if (data.drinks === null) {
            showMessage(cocktailList, `Geen cocktails gevonden voor "${searchTerm}".`);
            return;
        }

        for (const cocktail of data.drinks) {
            showMessage(cocktailList, cocktail.strDrink);
        }
    } catch (error) {
        console.error(`Er ging iets mis: ${error.message}`);
    }
};

document.querySelector("#searchButton").addEventListener("click", searchCocktails);
