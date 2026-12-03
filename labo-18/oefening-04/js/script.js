const searchEl = document.querySelector('#search');
const countEl = document.querySelector('#count');
const itemEls = document.querySelectorAll('#cities li');

searchEl.addEventListener('keyup', (event) => {
    // event.key vertelt welke toets ingedrukt werd
    if (event.key === 'Escape') {
        searchEl.value = '';
    }

    const query = searchEl.value.toLowerCase();
    let visibleCount = 0;

    itemEls.forEach((itemEl) => {
        if (itemEl.textContent.toLowerCase().includes(query)) {
            itemEl.classList.remove('hidden');
            visibleCount++;
        } else {
            itemEl.classList.add('hidden');
        }
    });

    countEl.textContent = `${visibleCount} van de ${itemEls.length} steden`;
});
