# Midterm Web - Demo Giang vien (Tien si Fullstack)

De thi: **CATH GK DHTTH17 - DE 1** - Trang Pawsitively Pet Clinic.

## Cau truc
```
/               -> index.html (redirect sang html/home.html cho GitHub Pages)
html/home.html  -> Trang chinh theo layout de thi (nav, 4 section, 2 footer)
css/style.css   -> Toan bo style roi (khong inline), @media responsive + print
js/main.js      -> Media functions: matchMedia, <audio>, Audio(), Web Speech API
images/         -> Anh dinh kem + welcome.wav (nhac chao mung)
```

## Media functions dug demo (luu y ki "media")
1. **CSS `@media`**: breakpoint 960px / 640px (mobile 1 cot + hamburger), `@media print`.
2. **`window.matchMedia`** trong JS: bat su kien doi kich thuoc man hinh.
3. **HTML5 `<audio>`**: phat `welcome.wav`, xu ly auto-play bi chan bang `catch()`.
4. **`new Audio()`** trong JS: nut "Phat am thanh chao mung".
5. **Web Speech API** (`speechSynthesis`): doc van ban section 4 bang tieng Viet.
6. **Viewport meta**: bat buoc de `@media` chay dung tren mobile.

## Deploy GitHub Pages
1. Push repo len GitHub.
2. Settings -> Pages -> Source: `Deploy from a branch` -> branch `master` (hoac `main`) -> `/ (root)` -> Save.
3. URL: `https://<username>.github.io/<repo>/` -> index.html tu dong chuyen toi `html/home.html`.
