const fetchUser = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Gebruiker')
        }, 1200)
    })
}

const fetchMessages = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Berichten')
        }, 500)
    })
}

const fetchSettings = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Instellingen')
        }, 1800)
    })
}

const failFast = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error('Netwerkfout'))
        }, 300)
    })
}

// Stap 1: na elkaar afwachten duurt 1200 + 500 + 1800 = 3500 ms,
// want elke await wacht tot de vorige klaar is.
const oneAfterTheOther = async () => {
    const start = Date.now()

    const user = await fetchUser()
    const messages = await fetchMessages()
    const settings = await fetchSettings()

    console.log('Na elkaar:', [user, messages, settings])
    console.log('Na elkaar duurde', Date.now() - start, 'ms')
}

// Stap 2 en 3: Promise.all() start alles tegelijk. De resultaten komen terug
// in dezelfde volgorde als je ze meegaf, en het geheel duurt ongeveer 1800 ms,
// dus even lang als de traagste.
const allTogether = async () => {
    const start = Date.now()

    try {
        const results = await Promise.all([
            fetchUser(),
            fetchMessages(),
            fetchSettings(),
        ])

        console.log('Alles klaar:', results)
        console.log('Promise.all duurde', Date.now() - start, 'ms')
    } catch (error) {
        console.error('Eén van de promises faalde:', error.message)
    }
}

// Stap 4: Promise.race() geeft enkel de snelste terug.
// Dat is fetchMessages() na 500 ms.
const fastest = async () => {
    try {
        const result = await Promise.race([
            fetchUser(),
            fetchMessages(),
            fetchSettings(),
        ])

        console.log('Snelste:', result)
    } catch (error) {
        console.error('Snelste faalde:', error.message)
    }
}

// Stap 5: Promise.all() breekt meteen af bij de eerste reject.
// fetchUser() loopt nog door, maar het resultaat ervan gebruiken we niet.
const withError = async () => {
    try {
        const results = await Promise.all([fetchUser(), failFast()])
        console.log('Komt niet aan bod:', results)
    } catch (error) {
        console.error('Promise.all afgebroken:', error.message)
    }
}

oneAfterTheOther()
allTogether()
fastest()
withError()
