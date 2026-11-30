const multiply = (number1, number2) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(number1 * number2)
        }, 2000)
    })
}

// Zonder await krijg je het Promise-object, niet de waarde.
// In de console staat er 'Promise { <pending> }', want op dit moment is de
// asynchrone operatie nog niet klaar. Klap je de regel na 2 seconden opnieuw
// open, dan staat de Promise op 'fulfilled' met als waarde 28.
console.log('Zonder await:', multiply(4, 7))

// Met await wacht JavaScript tot de Promise 'fulfilled' is en krijg je de
// waarde die aan resolve() is meegegeven.
// Dit mag hier op het hoogste niveau omdat dit script een module is.
console.log('Met await:', await multiply(4, 7))

// Stap 4: await in een gewone functie geeft een SyntaxError, want await mag
// enkel in een async-functie of op het hoogste niveau van een module.
// const toonFout = () => {
//     console.log('In een gewone functie:', await multiply(4, 7))
// }
// toonFout()

// Stap 5: met async werkt het wel
const toonResultaat = async () => {
    console.log('In een async-functie:', await multiply(4, 7))
}

toonResultaat()
