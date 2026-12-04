const openButtonEl = document.querySelector('#openDialog');
const dialogEl = document.querySelector('#orderDialog');
const totalEl = document.querySelector('#dialogTotal');
const messageEl = document.querySelector('#message');

const total = 24.5;

openButtonEl.addEventListener('click', () => {
    // De inhoud van de dialoog vullen voor we hem openen
    totalEl.textContent = `Totaal: € ${total.toFixed(2)}`;

    // showModal() opent de dialoog als modal: de achtergrond wordt verduisterd
    dialogEl.showModal();
});

// Het formulier met method="dialog" sluit de dialoog zelf en zet returnValue
// op de value van de knop waarop geklikt werd
dialogEl.addEventListener('close', () => {
    if (dialogEl.returnValue === 'confirm') {
        messageEl.textContent = 'Bedankt voor je bestelling!';
    } else {
        // Ook bij Escape komen we hier, met een lege returnValue
        messageEl.textContent = 'Je bestelling werd geannuleerd.';
    }
});
