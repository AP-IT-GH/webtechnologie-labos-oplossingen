const showJoke = async () => {
    try {
        const response = await fetch("https://v2.jokeapi.dev/joke/Programming?type=twopart");

        if (!response.ok) {
            throw new Error(`Request mislukt met status ${response.status}`);
        }

        const joke = await response.json();
        const jokeContainer = document.querySelector("#jokeContainer");
        jokeContainer.textContent = "";

        const setup = document.createElement("p");
        setup.textContent = joke.setup;
        jokeContainer.appendChild(setup);

        const delivery = document.createElement("p");
        delivery.textContent = joke.delivery;
        jokeContainer.appendChild(delivery);
    } catch (error) {
        console.error(`Er ging iets mis: ${error.message}`);
    }
};

document.querySelector("#loadJokeButton").addEventListener("click", showJoke);
