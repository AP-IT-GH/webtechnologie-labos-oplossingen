// Vraag toestemming zodra de pagina geladen is
const vraagToestemming = async () => {
    const permission = await Notification.requestPermission()

    if (permission === 'granted') {
        new Notification('Hello world')
    } else {
        console.log('Toestemming geweigerd')
    }
}

vraagToestemming()
