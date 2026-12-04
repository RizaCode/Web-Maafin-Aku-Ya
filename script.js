
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

const openBtn = document.getElementById("openBtn");
const backBtn = document.getElementById("backBtn");

// Membuka surat
openBtn.addEventListener("click", () => {
    envelope.classList.add("hidden");
    letter.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Kembali ke amplop
backBtn.addEventListener("click", () => {
    letter.classList.add("hidden");
    envelope.classList.remove("hidden");
});

// Animasi hati
const heartsContainer = document.getElementById("hearts");

function createHeart() {
    const heart = document.createElement("span");

    heart.innerHTML = "♡";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 700);
