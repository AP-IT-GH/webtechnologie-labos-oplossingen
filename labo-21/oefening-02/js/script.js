const showBitcoinValue = async () => {
    try {
        const response = await fetch("https://sampleapis.assimilate.be/bitcoin/current");

        if (!response.ok) {
            throw new Error(`Request mislukt met status ${response.status}`);
        }

        const data = await response.json();
        const value = data.bpi.EUR.rate_float.toFixed(4);
        document.querySelector("#bitcoinValue").textContent = `1 bitcoin heeft een waarde van ${value} euro.`;
    } catch (error) {
        console.error(`Er ging iets mis: ${error.message}`);
    }
};

showBitcoinValue();
