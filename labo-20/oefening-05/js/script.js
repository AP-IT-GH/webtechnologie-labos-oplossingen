// De multiply-functie blijft hetzelfde
const multiply = (number1, number2) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(number1 * number2)
        }, 1000)
    })
}

const main = async () => {
    try {
        let result = await multiply(2, 3)
        console.log('Stap 1:', result)

        result = await multiply(result, 2)
        console.log('Stap 2:', result)

        result = await multiply(result, 2)
        console.log('Stap 3:', result)

        // Hier gooien we bewust een fout om te testen
        throw new Error('Iets is fout gegaan tijdens stap 3')

        // De stappen hieronder worden niet meer uitgevoerd: zodra er in het
        // try-blok een fout wordt gegooid, springt JavaScript meteen naar catch.
        result = await multiply(result, 2)
        console.log('Stap 4:', result)

        result = await multiply(result, 2)
        console.log('Stap 5:', result)
    } catch (error) {
        console.error('Fout opgevangen:', error.message)
    }
}

main()
