
/* PERSONAL DETAILS */
const CONFIG = {
  name: "Someone Special",

  letter: `আজকের এই বিশেষ দিনে আপনাকে জানাই জন্মদিনের অনেক অনেক শুভেচ্ছা।

আপনার জীবনের প্রতিটি নতুন সকাল বয়ে আনুক নতুন আশা, আনন্দ ও সুন্দর কিছু মুহূর্ত।

আপনার সব স্বপ্ন পূরণ হোক। জীবনের প্রতিটি পথে আপনি সাফল্য ও ভালোবাসা খুঁজে পান।

আপনার মুখের হাসি সবসময় অটুট থাকুক। আপনার আগামী দিনগুলো হয়ে উঠুক আরও সুন্দর ও আনন্দময়।

আপনার জন্য রইল অনেক অনেক শুভকামনা। শুভ জন্মদিন! ❤️`
};


/* SET NAME */
document.getElementById("introName").textContent = CONFIG.name;
document.getElementById("mainName").textContent = CONFIG.name;


/* DECEMBER 2026 CALENDAR */
const calendarGrid = document.getElementById("calendarGrid");

const weekdays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

weekdays.forEach(day => {
  const el = document.createElement("div");
  el.className = "calendar-day";
  el.textContent = day;
  calendarGrid.appendChild(el);
});

// December 1, 2026 is Tuesday.
for (let i = 0; i < 2; i++) {
  const empty = document.createElement("div");
  empty.className = "calendar-date empty";
  calendarGrid.appendChild(empty);
}

for (let day = 1; day <= 31; day++) {
  const cell = document.createElement("div");

  cell.className = "calendar-date" + (day === 31 ? " special" : "");
  cell.textContent = day;

  if (day === 31) {
    cell.title = "The last day of 2026";
  }

  calendarGrid.appendChild(cell);
}


/* OPEN GIFT + MUSIC */
const intro = document.getElementById("introScreen");
const site = document.getElementById("siteContent");
const music = document.getElementById("bgMusic");

document.getElementById("openGift").addEventListener("click", () => {

  intro.classList.add("leaving");

  music.volume = 0.65;

  music.play().catch(() => {
    console.log("Check the background music file path.");
  });

  setTimeout(() => {

    intro.style.display = "none";

    site.classList.add("entered");

    document.body.classList.remove("locked");

    window.scrollTo(0, 0);

    observeSections();

  }, 900);

});


/* LETTER BUTTON + TYPING ANIMATION */
let letterStarted = false;

document.getElementById("openLetter").addEventListener("click", () => {

  if (letterStarted) return;

  letterStarted = true;

  const buttonArea = document.getElementById("letterOpening");
  const target = document.getElementById("letterText");

  buttonArea.classList.add("hide");

  setTimeout(() => {

    buttonArea.style.display = "none";

    target.style.display = "block";

    requestAnimationFrame(() => {

      target.classList.add("show");

      let i = 0;

      function type() {

        if (i < CONFIG.letter.length) {

          target.textContent += CONFIG.letter.charAt(i);

          i++;

          setTimeout(type, 35);

        }

      }

      type();

    });

  }, 500);

});


/* SCROLL REVEAL */
function observeSections() {

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  document.querySelectorAll(".reveal, .photo").forEach(el => {

    observer.observe(el);

  });

}


/* PHOTO LIGHTBOX */
const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".photo img").forEach(img => {

  img.addEventListener("click", () => {

    lightboxImage.src = img.src;

    lightbox.classList.add("show");

  });

});


/* CLOSE LIGHTBOX */
document.getElementById("closeLightbox").onclick = () => {

  lightbox.classList.remove("show");

};


lightbox.addEventListener("click", e => {

  if (e.target === lightbox) {

    lightbox.classList.remove("show");

  }

});


/* FLOATING PARTICLES */
function createParticle() {

  if (intro.style.display !== "none") return;

  const p = document.createElement("div");

  p.className = "particle";

  p.textContent = ["✦", "♥", "✧", "❀"][
    Math.floor(Math.random() * 4)
  ];

  p.style.left = Math.random() * 100 + "vw";

  p.style.fontSize = (10 + Math.random() * 15) + "px";

  p.style.animationDuration = (7 + Math.random() * 8) + "s";

  document.body.appendChild(p);

  setTimeout(() => {
    p.remove();
  }, 16000);

}


/* PARTICLE INTERVAL */
setInterval(createParticle, 850);
