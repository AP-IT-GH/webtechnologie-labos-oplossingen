const socials = [
    { platform: "youtube", link: "https://www.youtube.com" },
    { platform: "instagram", link: "https://www.instagram.com/" },
    { platform: "facebook", link: "https://www.facebook.com/" },
    { platform: "twitter", link: "https://twitter.com/" },
];

const listEl = document.querySelector('#socials');

// Elk icoon wordt element per element opgebouwd met createElement en appendChild
socials.forEach(({ platform, link }) => {
    const itemEl = document.createElement('li');
    const linkEl = document.createElement('a');
    const imageEl = document.createElement('img');

    linkEl.href = link;
    linkEl.target = '_blank';

    imageEl.src = `assets/icon${platform}.png`;
    imageEl.alt = `${platform} icoon`;

    linkEl.appendChild(imageEl);
    itemEl.appendChild(linkEl);
    listEl.appendChild(itemEl);
});
