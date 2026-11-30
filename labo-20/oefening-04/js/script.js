// De multiply-functie blijft dezelfde
const multiply = (number1, number2) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(number1 * number2)
        }, 1000) // Kortere wachttijd om het testen sneller te maken
    })
}

// Vijf stappen na elkaar, met telkens het tussenresultaat als nieuwe input.
// Eén async-functie en één variabele volstaan.
const main = async () => {
    try {
        let result = await multiply(2, 3)
        console.log('Stap 1:', result)

        result = await multiply(result, 2)
        console.log('Stap 2:', result)

        result = await multiply(result, 2)
        console.log('Stap 3:', result)

        result = await multiply(result, 2)
        console.log('Stap 4:', result)

        result = await multiply(result, 2)
        console.log('Stap 5:', result)
    } catch (error) {
        console.error('Er ging iets mis:', error.message)
    }
}

main()
