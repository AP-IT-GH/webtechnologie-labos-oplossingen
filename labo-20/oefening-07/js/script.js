// Een eigen Promise die kan slagen of mislukken
const checkStock = (amount) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (amount >= 5) {
                resolve(`Genoeg op voorraad: ${amount} stuks`)
            } else {
                reject(new Error(`Te weinig voorraad: ${amount} stuks`))
            }
        }, 2000)
    })
}

// await geeft de waarde van resolve() terug, en gooit wat reject() meegeeft.
// Die fout vang je op met try/catch.
const showStock = async (amount) => {
    try {
        const message = await checkStock(amount)
        console.log('Geslaagd:', message)
    } catch (error) {
        console.error('Mislukt:', error.message)
    }
}

showStock(7) // resolve
showStock(2) // reject
