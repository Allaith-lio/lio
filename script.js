const btn = document.getElementById("generateBtn");
const resultBox = document.getElementById("resultBox");
const numberEl = document.getElementById("number");
const emojiEl = document.getElementById("emoji");
const messageEl = document.getElementById("message");
const giftBtn = document.getElementById("giftBtn");

let currentNumber = null;

btn.addEventListener("click", () => {
    const n = Math.floor(Math.random() * 101);
    currentNumber = n;

    numberEl.textContent = n;
    resultBox.classList.remove("hidden");
    giftBtn.classList.remove("hidden");

    if (n === 0) {
        emojiEl.textContent = "😎";
        messageEl.textContent = "انت ثورجي  😎";
    } 
    else if (n > 50) {
        emojiEl.textContent = "😂";
        messageEl.textContent = "شكلك فلول   😂";
    } 
    else {
        emojiEl.textContent = "🤣";
        messageEl.textContent = "بتحبو شوي بس 🤣";
    }
});

// زر الهدية → فتح الفيديو المناسب
giftBtn.addEventListener("click", () => {
    if (currentNumber > 50) {
        window.location.href = "https://youtu.be/D0jle5LBEK4?si=ucoNIpgQvInaiGMg";
    } else {
        window.location.href = "https://youtu.be/nfd7o4-Rb-0?si=casolIIkmX4GsjOS";
    }
});