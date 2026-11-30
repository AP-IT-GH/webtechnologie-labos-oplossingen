// Oefening 2, 4 en 5 herschreven met .then() en .catch()
const multiply = (number1, number2) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(number1 * number2)
        }, 1000)
    })
}

// Oefening 2 - Notificatie-toestemming vragen
// Hier heb je geen async-functie nodig: .then() mag overal.
Notification.requestPermission().then((permission) => {
    if (permission === 'granted') {
        new Notification('Hello world')
    } else {
        console.log('Toestemming geweigerd')
    }
})

// Oefening 4 - Vijf stappen na elkaar, plat geschreven.
// In elke .then() returnen we de volgende Promise, zodat de .then() eronder
// het resultaat daarvan binnenkrijgt. Vergeet je die return, dan krijgt de
// volgende .then() undefined binnen.
multiply(2, 3)
    .then((result) => {
        console.log('Stap 1:', result)
        return multiply(result, 2)
    })
    .then((result) => {
        console.log('Stap 2:', result)
        return multiply(result, 2)
    })
    .then((result) => {
        console.log('Stap 3:', result)
        return multiply(result, 2)
    })
    .then((result) => {
        console.log('Stap 4:', result)
        return multiply(result, 2)
    })
    .then((result) => {
        console.log('Stap 5:', result)
    })
    .catch((error) => {
        console.error('Er ging iets mis:', error.message)
    })

// Oefening 5 - Foutafhandeling met .catch() in plaats van try/catch
multiply(2, 3)
    .then((result) => {
        console.log('Fouttest stap 1:', result)
        return multiply(result, 2)
    })
    .then((result) => {
        console.log('Fouttest stap 2:', result)
        return multiply(result, 2)
    })
    .then((result) => {
        console.log('Fouttest stap 3:', result)
        throw new Error('Iets is fout gegaan tijdens stap 3')
    })
    .then((result) => {
        console.log('Fouttest stap 4 komt niet meer aan bod:', result)
    })
    .catch((error) => {
        console.error('Fout opgevangen:', error.message)
    })
