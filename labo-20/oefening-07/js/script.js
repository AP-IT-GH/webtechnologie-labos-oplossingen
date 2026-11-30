// Een eigen Promise die kan slagen of mislukken
const checkVoorraad = (aantal) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (aantal >= 5) {
                resolve(`Genoeg op voorraad: ${aantal} stuks`)
            } else {
                reject(new Error(`Te weinig voorraad: ${aantal} stuks`))
            }
        }, 2000)
    })
}

// await geeft de waarde van resolve() terug, en gooit wat reject() meegeeft.
// Die fout vang je op met try/catch.
const toonVoorraad = async (aantal) => {
    try {
        const bericht = await checkVoorraad(aantal)
        console.log('Geslaagd:', bericht)
    } catch (fout) {
        console.error('Mislukt:', fout.message)
    }
}

toonVoorraad(7) // resolve
toonVoorraad(2) // reject
