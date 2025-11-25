// ❤️ Heart Animation
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 2) + "s";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
}

// 🌹 White Roses
function createRose() {
    const rose = document.createElement("img");
    rose.src = "images/rose.png";
    rose.className = "rose";
    rose.style.left = Math.random() * 100 + "vw";
    rose.style.animationDuration = (4 + Math.random() * 2) + "s";
    document.body.appendChild(rose);

    setTimeout(() => rose.remove(), 6000);
}

// Tap button creates hearts + roses
document.getElementById("tapBtn").addEventListener("click", () => {
    for (let i = 0; i < 10; i++) {
        createHeart();
        createRose();
    }
});

// Background Music (iOS needs tap to play)
document.getElementById("musicBtn").addEventListener("click", () => {
    const music = document.getElementById("bg-music");
    music.play();
});
