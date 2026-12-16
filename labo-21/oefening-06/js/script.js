const sendPost = async (event) => {
    event.preventDefault();
    const result = document.querySelector("#result");

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: document.querySelector("#titleInput").value,
                body: document.querySelector("#bodyInput").value,
                userId: 1
            })
        });

        if (!response.ok) {
            throw new Error(`Request mislukt met status ${response.status}`);
        }

        const post = await response.json();
        result.textContent = `Bericht ${post.id} aangemaakt (status ${response.status})`;
    } catch (error) {
        console.error(`Er ging iets mis: ${error.message}`);
    }
};

document.querySelector("form").addEventListener("submit", sendPost);
