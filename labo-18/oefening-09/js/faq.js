// Alle knoppen met de class collapsible ophalen
const collapsibleEls = document.querySelectorAll('.collapsible');

collapsibleEls.forEach((collapsibleEl) => {
    collapsibleEl.addEventListener('click', () => {
        // De knop zelf kleurt mee zolang het antwoord openstaat
        collapsibleEl.classList.toggle('active');

        // De paragraaf net onder de knop toont of verbergt zich via dezelfde class
        const contentEl = collapsibleEl.nextElementSibling;

        contentEl.classList.toggle('open');
    });
});
