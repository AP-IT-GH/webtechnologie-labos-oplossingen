// De multiply-functie zoals opgegeven
const multiply = (number1, number2) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(number1 * number2)
        }, 5000) // Simuleert een trage bewerking
    })
}

const main = async () => {
    try {
        const result = await multiply(4, 7)
        console.log('Resultaat:', result)
    } catch (error) {
        console.error('Er ging iets mis:', error.message)
    }
}

main()
