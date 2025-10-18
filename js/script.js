// Animate each child separately: images and text
const faders = document.querySelectorAll(".fade-in-left, .fade-in-right");

function showFaders() {
    const triggerBottom = window.innerHeight * 0.85;

    faders.forEach(fader => {
        const top = fader.getBoundingClientRect().top;

        if(top < triggerBottom) {
            fader.classList.add("visible"); // triggers CSS animation
        }
    });
}

window.addEventListener("scroll", showFaders);
window.addEventListener("load", showFaders);
