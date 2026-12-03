const socials = [
    { platform: "youtube", link: "https://www.youtube.com" },
    { platform: "instagram", link: "https://www.instagram.com/" },
    { platform: "facebook", link: "https://www.facebook.com/" },
    { platform: "twitter", link: "https://twitter.com/" },
];

const listEl = document.querySelector('#socials');

// Alternatieve oplossing: dezelfde HTML, maar per platform in één keer als string.
// Wissel in index.html de script-tag om als je deze versie wil zien.
socials.forEach(({ platform, link }) => {
    listEl.insertAdjacentHTML('beforeend', `
        <li>
            <a href="${link}" target="_blank">
                <img src="assets/icon${platform}.png" alt="${platform} icoon" />
            </a>
        </li>
    `);
});
