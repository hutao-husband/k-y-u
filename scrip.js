
/* =========================
   1. MỞ PHONG BÌ
========================= */

function openLetter() {

    const envelope = document.getElementById("envelope");

    envelope.classList.add("open");

    setTimeout(() => {

        document.getElementById("intro").classList.add("hide");

        document.getElementById("main").classList.add("show");

    }, 1200);
}


/* =========================
   2. ĐỒNG HỒ ĐẾM NGƯỢC
========================= */

// Ngày tổ chức: 02/01/2027, 07:00 sáng

const target = new Date(
    "2027-01-02T07:00:00+07:00"
).getTime();


function countdown() {

    const now = Date.now();

    const distance = target - now;

    if (distance <= 0) {

        document.getElementById("countdown").innerHTML =
            "<h2>OUR SPECIAL DAY IS HERE! ♡</h2>";

        return;
    }

    const days = Math.floor(distance / 86400000);

    const hours = Math.floor(distance / 3600000) % 24;

    const minutes = Math.floor(distance / 60000) % 60;

    const seconds = Math.floor(distance / 1000) % 60;


    document.getElementById("days").innerText = days;

    document.getElementById("hours").innerText = hours;

    document.getElementById("minutes").innerText = minutes;

    document.getElementById("seconds").innerText = seconds;
}


// Chạy đồng hồ

countdown();

setInterval(countdown, 1000);


/* =========================
   3. HIỆU ỨNG CÁNH HOA
========================= */

const symbols = ["✿", "❀", "♡", "✧", "🌸"];


function createFlower() {

    const flower = document.createElement("div");

    flower.className = "flower";

    flower.innerText =
        symbols[Math.floor(Math.random() * symbols.length)];

    flower.style.left = Math.random() * 100 + "vw";

    flower.style.fontSize =
        (12 + Math.random() * 16) + "px";

    flower.style.opacity =
        Math.random() * 0.5 + 0.3;

    flower.style.animationDuration =
        (6 + Math.random() * 7) + "s";

    document.body.appendChild(flower);


    setTimeout(() => {

        flower.remove();

    }, 13000);
}


// Tạo cánh hoa liên tục

setInterval(createFlower, 650);


/* =========================
   4. NÚT XÁC NHẬN
========================= */

function confirm() {

    document.getElementById("response").innerText =
        "Yay! Hẹn gặp bạn ngày 02/01/2027 nhé! ♡";
}


/* =========================
   5. NHẠC NỀN
========================= */

let playing = false;


async function toggleMusic() {

    const music = document.getElementById("music");

    const btn = document.getElementById("musicBtn");


    if (!playing) {

        try {

            await music.play();

            playing = true;

            btn.innerText = "Ⅱ";

        } catch (error) {

            alert("Hãy thêm file music.mp3 vào thư mục website nhé!");

        }

    } else {

        music.pause();

        playing = false;

        btn.innerText = "♪";

    }
}
