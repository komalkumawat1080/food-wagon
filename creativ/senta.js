
// script.js
const button = document.getElementById('wishBtn');
const greeting = document.getElementById('greeting');



button.addEventListener('click', () => {
    const randomWish = wishes[Math.floor(Math.random() * wishes.length)];

    greeting.style.opacity = 0;
    setTimeout(() => {
        greeting.innerText = randomWish;
        greeting.style.opacity = 1;
    }, 200);
});