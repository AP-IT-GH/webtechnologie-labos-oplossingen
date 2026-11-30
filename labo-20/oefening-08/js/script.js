const haalGebruiker = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Gebruiker')
        }, 1200)
    })
}

const haalBerichten = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Berichten')
        }, 500)
    })
}

const haalInstellingen = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Instellingen')
        }, 1800)
    })
}

const faalSnel = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error('Netwerkfout'))
        }, 300)
    })
}

// Stap 1: na elkaar afwachten duurt 1200 + 500 + 1800 = 3500 ms,
// want elke await wacht tot de vorige klaar is.
const naElkaar = async () => {
    const start = Date.now()

    const gebruiker = await haalGebruiker()
    const berichten = await haalBerichten()
    const instellingen = await haalInstellingen()

    console.log('Na elkaar:', [gebruiker, berichten, instellingen])
    console.log('Na elkaar duurde', Date.now() - start, 'ms')
}

// Stap 2 en 3: Promise.all() start alles tegelijk. De resultaten komen terug
// in dezelfde volgorde als je ze meegaf, en het geheel duurt ongeveer 1800 ms,
// dus even lang als de traagste.
const samen = async () => {
    const start = Date.now()

    try {
        const resultaten = await Promise.all([
            haalGebruiker(),
            haalBerichten(),
            haalInstellingen(),
        ])

        console.log('Alles klaar:', resultaten)
        console.log('Promise.all duurde', Date.now() - start, 'ms')
    } catch (fout) {
        console.error('Eén van de promises faalde:', fout.message)
    }
}

// Stap 4: Promise.race() geeft enkel de snelste terug.
// Dat is haalBerichten() na 500 ms.
const snelste = async () => {
    try {
        const resultaat = await Promise.race([
            haalGebruiker(),
            haalBerichten(),
            haalInstellingen(),
        ])

        console.log('Snelste:', resultaat)
    } catch (fout) {
        console.error('Snelste faalde:', fout.message)
    }
}

// Stap 5: Promise.all() breekt meteen af bij de eerste reject.
// haalGebruiker() loopt nog door, maar het resultaat ervan gebruiken we niet.
const metFout = async () => {
    try {
        const resultaten = await Promise.all([haalGebruiker(), faalSnel()])
        console.log('Komt niet aan bod:', resultaten)
    } catch (fout) {
        console.error('Promise.all afgebroken:', fout.message)
    }
}

naElkaar()
samen()
snelste()
metFout()
