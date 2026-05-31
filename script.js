const words = [
    "CYBORG",
    "AI",
    "FUTURE",
    "EVOLUTION"
];

let wordIndex = 0;
let charIndex = 0;

const typing = document.getElementById("typing");

function typeEffect() {

    if (charIndex < words[wordIndex].length) {

        typing.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;

        setTimeout(typeEffect, 150);

    } else {

        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {

    if (charIndex > 0) {

        typing.textContent =
            words[wordIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 100);

    } else {

        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }

        setTimeout(typeEffect, 300);
    }
}

typeEffect();