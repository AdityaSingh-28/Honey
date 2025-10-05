let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
function showSlide(index) {
    slides.forEach((s, i) => s.classList.toggle("active", i === index));
}
function changeSlide(n) {
    currentSlide = (currentSlide + n + slides.length) % slides.length;
    showSlide(currentSlide);
}
setInterval(() => changeSlide(1), 4000);

function startCelebration() {
    const music = document.getElementById("music");
    const moon = document.querySelector(".moon");
    moon.style.opacity = "1"; // fade in moon
    music.volume = 0.4;
    music.loop = true;
    music.play();

    for (let i = 0; i < 60; i++) {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 3 + 2) + "s";
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 5000);
    }
    setTimeout(() => showPopup(), 2000);
}


function cutCake() {
    const cake = document.querySelector(".cake");
    const flame = document.querySelector(".flame");
    cake.classList.add("cut");
    flame.classList.add("out");
    burstConfetti(80);
}


function burstConfetti(count) {
    for (let i = 0; i < count; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 70%)`;
        confetti.style.animationDuration = (Math.random() * 2 + 2) + "s";
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}


function showPopup() {
    const popup = document.getElementById("popup");
    popup.style.display = "flex";

    const bgs = document.querySelectorAll(".popup-bg");
    let index = 0;
    setInterval(() => {
        bgs.forEach(bg => bg.classList.remove("active"));
        bgs[index].classList.add("active");
        index = (index + 1) % bgs.length;
    }, 4000);
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}