const convertTimestamp = async () => {
    const timestamp = document.querySelector("#timestampInput").value;
    const result = document.querySelector("#result");

    if (timestamp === "") {
        result.textContent = "Vul een UNIX-timestamp in.";
        return;
    }

    try {
        const response = await fetch(`https://helloacm.com/api/unix-timestamp-converter/?cached&s=${timestamp}`);

        if (!response.ok) {
            throw new Error(`Request mislukt met status ${response.status}`);
        }

        const convertedTime = await response.json();
        result.textContent = `Geconverteerde tijd: ${convertedTime}`;
    } catch (error) {
        console.error(`Er ging iets mis: ${error.message}`);
    }
};

document.querySelector("#convertButton").addEventListener("click", convertTimestamp);
