// ============================================================
// DEMO GIANG VIEN - Tien si Fullstack
// js/main.js - Cac "media function" dung JavaScript + HTML5 Media API
//  1. Menu hamburger (window.matchMedia - media query trong JS)
//  2. Web Speech API: doc van ban bang gioi tinh (speechSynthesis)
//  3. Audio element (<audio>): panel hien khi audio san sang
//  4. Validate form dat lich hen + thong bao bang gioi tinh
// ============================================================

document.addEventListener("DOMContentLoaded", function () {

    // ---------- 1. MENU HAMBURGER ----------
    const hamburger = document.getElementById("btn-menu");
    const menu = document.getElementById("main-menu");

    if (hamburger && menu) {
        hamburger.addEventListener("click", function () {
            menu.classList.toggle("open");
        });
    }

    // Media function trong JS: matchMedia bat su kien doi kich thuoc man hinh
    const mqMobile = window.matchMedia("(max-width: 640px)");
    function handleResize(e) {
        // Roi kho che do mobile thi dong menu lai
        if (!e.matches && menu) menu.classList.remove("open");
    }
    if (mqMobile.addEventListener) {
        mqMobile.addEventListener("change", handleResize);
    } else {
        mqMobile.addListener(handleResize); // tuong thich trinh duyet cu
    }

    // ---------- 2. AUDIO ELEMENT (HTML5 <audio>) + JS Audio() ----------
    const audioPanel = document.getElementById("audio-panel");
    const audio = document.getElementById("bg-audio");
    const btnSound = document.getElementById("btn-sound");

    if (audio && audioPanel) {
        audio.addEventListener("canplaythrough", function () {
            audioPanel.classList.add("visible");
            // Auto-play: nhieu trinh duyet chan -> dung try/catch,
            // nguoi dung se bam nut "Phat am thanh chao mung".
            audio.play().catch(function () {
                console.log("Auto-play bi chan - hay bam nut Play.");
            });
        });
    }

    // Media function demo: tao doi tuong Audio() trong JS roi moi play()
    if (btnSound) {
        btnSound.addEventListener("click", function () {
            const jsAudio = new Audio("../images/welcome.wav");
            jsAudio.volume = 0.8;
            jsAudio.play().catch(function () {
                console.log("Khong phat duoc Audio() trong JS.");
            });
        });
    }

    // ---------- 3. WEB SPEECH API (text-to-speech) ----------
    function speak(text) {
        if (!("speechSynthesis" in window)) {
            console.log("Trinh duyet khong ho tro Web Speech API.");
            return;
        }
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = "vi-VN";      // Thu tieng Viet, fallback tieng Anh
        utter.rate = 0.95;
        window.speechSynthesis.cancel(); // Huy cau doc dang goi tru do
        window.speechSynthesis.speak(utter);
    }

    // Nut "Doc tin nhan" o section 4
    const btnSpeak = document.getElementById("btn-speak");
    if (btnSpeak) {
        btnSpeak.addEventListener("click", function () {
            const content = document.getElementById("section4-content");
            if (content) speak(content.innerText);
        });
    }

    // ---------- 4. VALIDATE FORM DAT LICH HEN ----------
    const form = document.getElementById("form-appointment");
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault(); // Khong tai lai trang (demo)

            const petName = document.getElementById("pet-name").value.trim();
            const msg = document.getElementById("form-msg");

            if (petName === "") {
                msg.textContent = "Vui long nhap ten thu cung!";
                msg.classList.remove("ok");
                speak("Vui long nhap ten thu cung");
                return;
            }

            if (petName.length > 10) {
                msg.textContent = "Ten thu cung toi da 10 ky tu!";
                msg.classList.remove("ok");
                return;
            }

            msg.textContent = "Cam on ban, " + petName +
                " da dat lich kham thanh cong!";
            msg.classList.add("ok");
            speak("Da ghi nho lich hen cho " + petName);
        });
    }
});
