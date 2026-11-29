
gsap.registerPlugin(ScrollTrigger);

/* =========================
   DATA CHAPTER
========================= */

const chapters = [
  {
    title: "The Identity",
    italic: "behind the name.",
    kicker: "01 / INTRODUCTION",
    text: "Nama yang digunakan di dunia digital adalah <strong>JUUNA</strong>. Di balik nama itu ada Panca Arjuna Putra, seseorang yang sedang membangun identitasnya melalui kreativitas, teknologi, dan berbagai eksperimen.",
    cards: [["NAMA","Panca Arjuna Putra"],["ALIAS","JUUNA / JUUMAO"],["DOMISILI","Cirebon, Indonesia"],["STATUS","Student"]],
    game: ["01 / IDENTITY TEST","Seberapa kenal kamu dengan identitas ini?","Klik tombol untuk membuka fakta acak.","identity"]
  },
  {
    title: "School",
    italic: "and everyday life.",
    kicker: "02 / EDUCATION",
    text: "Perjalanan pendidikan berlangsung di <strong>SMK Negeri 2 Kota Cirebon</strong>, kelas X Busana 3. Dunia sekolah menjadi tempat belajar, bertemu orang baru, bekerja sama, dan mengembangkan kemampuan.",
    cards: [["SEKOLAH","SMK 2 Kota Cirebon"],["KELAS","X Busana 3"],["JURUSAN","Busana"],["KEGIATAN","Belajar & berorganisasi"]],
    game: ["02 / QUICK QUIZ","Tes pengetahuan sekolah.","Pilih jawaban yang benar: kelas yang sedang ditempati?","quiz"]
  },
  {
    title: "Personality",
    italic: "still evolving.",
    kicker: "03 / PERSONALITY",
    text: "Tidak semua hal harus langsung sempurna. Ada proses mencoba, salah, memperbaiki, lalu mencoba lagi. Rasa ingin tahu menjadi salah satu alasan untuk terus mempelajari hal baru.",
    cards: [["CURIOSITY","Tinggi"],["APPROACH","Eksperimental"],["MINDSET","Terus berkembang"],["PRINCIPLE","Belajar dari proses"]],
    game: ["03 / PERSONALITY METER","Atur tingkat rasa penasaran.","Geser slider untuk melihat hasilnya.","slider"]
  },
  {
    title: "Creative",
    italic: "by nature.",
    kicker: "04 / CREATIVE SIDE",
    text: "Desain, editing, menggambar, dan eksperimen visual adalah bagian dari perjalanan kreatif. Ketertarikan pada tampilan yang rapi dan detail mendorong proses eksplorasi.",
    cards: [["INTEREST","Graphic design"],["VISUAL","Dark & minimal"],["STYLE","Modern classic"],["TOOLS","Creative apps"]],
    game: ["04 / COLOR LAB","Pilih warna yang mewakili arsip ini.","Tekan salah satu warna untuk mengganti aksen.","color"]
  },
  {
    title: "Alight",
    italic: "in motion.",
    kicker: "05 / VIDEO EDITING",
    text: "Alight Motion menjadi salah satu ruang eksperimen untuk mempelajari keyframe, transisi, typography, efek visual, dan ritme editing. Setiap project adalah latihan untuk meningkatkan kualitas karya.",
    cards: [["APP","Alight Motion"],["FOCUS","Motion & typography"],["STYLE","Shake / cinematic"],["GOAL","Visual storytelling"]],
    game: ["05 / EDITING SEQUENCE","Susun urutan proses editing.","Tekan tombol sesuai urutan yang menurutmu benar.","sequence"]
  },
  {
    title: "Coding",
    italic: "into reality.",
    kicker: "06 / DEVELOPMENT",
    text: "Ketertarikan pada website berkembang dari eksperimen HTML, CSS, dan JavaScript. GitHub Pages menjadi salah satu tempat untuk mempublikasikan project, sedangkan Supabase digunakan untuk belajar database.",
    cards: [["HTML","Structure"],["CSS","Visual design"],["JAVASCRIPT","Interaction"],["BACKEND","Supabase"]],
    game: ["06 / TERMINAL","Masukkan perintah untuk membuka pesan.","Ketik: help","terminal"]
  },
  {
    title: "JUUMAO",
    italic: "a digital universe.",
    kicker: "07 / PERSONAL PROJECT",
    text: "JUUMAO adalah identitas project kreatif yang dikembangkan untuk berbagai eksperimen digital. Mulai dari website, ide aplikasi, desain, hingga konsep editor video.",
    cards: [["PROJECT","JUUMAO"],["DIRECTION","Digital creative"],["VISION","Build something useful"],["IDENTITY","Independent creation"]],
    game: ["07 / TYPE CHALLENGE","Ketik nama project dengan benar.","Tulis JUUMAO.","type"]
  },
  {
    title: "Music",
    italic: "in the background.",
    kicker: "08 / SOUNDTRACK",
    text: "Musik menjadi salah satu sumber inspirasi. Selera musik mencakup berbagai karakter, mulai dari rock, hip-hop, emo, hingga eksperimen musik elektronik.",
    cards: [["ROCK","Avenged Sevenfold"],["EMO RAP","XXXTentacion"],["ALTERNATIVE","Oliver Tree"],["HIP-HOP","2Pac"]],
    game: ["08 / MOOD SELECTOR","Pilih suasana musik.","Pilih salah satu mood untuk mendapatkan rekomendasi suasana.","mood"]
  },
  {
    title: "Anime",
    italic: "another world.",
    kicker: "09 / ENTERTAINMENT",
    text: "Anime menjadi salah satu hiburan yang disukai, terutama cerita fantasi, karakter utama yang kuat, perkembangan karakter, dan dunia dengan konsep yang menarik.",
    cards: [["COMPLETED","Naruto Shippuden"],["INTEREST","Fantasy"],["GENRE","Adventure"],["OTHER","The Apothecary Diaries"]],
    game: ["09 / STORY CHOICE","Pilih dunia cerita.","Tidak ada jawaban salah. Pilih jenis petualangan.","anime"]
  },
  {
    title: "Achievements",
    italic: "small milestones.",
    kicker: "10 / EXPERIENCE",
    text: "Setiap pencapaian menjadi bagian dari pengalaman. Beberapa pengalaman yang pernah dicapai adalah juara dua lomba menggambar, juara tiga battle JJ, dan terlibat dalam kepanitiaan Mega Collab.",
    cards: [["RANK 02","Lomba menggambar"],["RANK 03","Battle JJ"],["EVENT","Mega Collab"],["LESSON","Experience matters"]],
    game: ["10 / MILESTONE COUNTER","Hitung jumlah pencapaian.","Tekan tombol untuk menambah angka.","counter"]
  },
  {
    title: "Imagination",
    italic: "has no limits.",
    kicker: "11 / IDEAS",
    text: "Ide sering dimulai dari pertanyaan sederhana: bagaimana jika sebuah konsep dibuat menjadi sesuatu yang nyata? Dari sana muncul berbagai rencana website, game, aplikasi, dan project kreatif.",
    cards: [["IDEAS","Web & applications"],["EXPERIMENT","Interactive games"],["DREAM","Build original products"],["PROCESS","Imagine → Create"]],
    game: ["11 / NUMBER PUZZLE","Tebak angka rahasia dari 1 sampai 10.","Masukkan angka tebakanmu.","number"]
  },
  {
    title: "Digital",
    italic: "is a playground.",
    kicker: "12 / TECHNOLOGY",
    text: "Teknologi bukan sekadar alat, tetapi ruang untuk mencoba berbagai kemungkinan. Perangkat Android menjadi media utama untuk belajar, mengedit, mendesain, dan membangun project.",
    cards: [["DEVICE","Android"],["INTEREST","Customization"],["PLATFORM","GitHub"],["EXPLORATION","Mobile development"]],
    game: ["12 / REACTION TEST","Uji kecepatan reaksimu.","Tekan tombol mulai, lalu tunggu sampai tombol berubah hijau.","reaction"]
  },
  {
    title: "Learning",
    italic: "never stops.",
    kicker: "13 / KNOWLEDGE",
    text: "Belajar tidak hanya berlangsung di ruang kelas. Mencoba membuat sesuatu, membaca dokumentasi, memahami kesalahan, dan memperbaiki kode juga menjadi bagian dari proses belajar.",
    cards: [["METHOD","Practice"],["SOURCE","Documentation"],["HABIT","Experiment"],["TARGET","Improvement"]],
    game: ["13 / MEMORY GRID","Ingat posisi simbol yang muncul.","Klik mulai, lalu ulangi pola simbolnya.","memory"]
  },
  {
    title: "The Future",
    italic: "under construction.",
    kicker: "14 / NEXT CHAPTER",
    text: "Masa depan belum memiliki bentuk yang pasti. Fokusnya adalah terus mengembangkan kemampuan desain, editing, teknologi, dan membangun project yang bisa digunakan orang lain.",
    cards: [["SKILL","Creative technology"],["DIRECTION","Digital products"],["FOCUS","Consistency"],["STATUS","In progress"]],
    game: ["14 / FUTURE DECISION","Pilih langkah berikutnya.","Pilih salah satu bidang yang ingin kamu eksplorasi.","future"]
  },
  {
    title: "The Archive",
    italic: "continues.",
    kicker: "15 / CLOSING",
    text: "Arsip ini merangkum sebagian perjalanan, minat, dan project yang pernah dibahas. Isinya bisa berubah seiring waktu, karena identitas dan kemampuan tidak berhenti berkembang.",
    cards: [["CREATED BY","JUUNA"],["EDITION","2026"],["FORMAT","Digital archive"],["STATUS","Still evolving"]],
    game: ["15 / FINAL CHALLENGE","Susun kembali nama pembuat arsip.","Susun huruf berikut menjadi nama yang benar: A N U U J","scramble"]
  }
];

/* =========================
   RENDER CHAPTERS
========================= */

const container = document.getElementById("chapters");
const indexLinks = document.getElementById("indexLinks");

chapters.forEach((chapter, i) => {
  const number = String(i + 1).padStart(2, "0");

  const cards = chapter.cards.map(item => `
    <div class="info-card">
      <small>${item[0]}</small>
      <h3>${item[1]}</h3>
    </div>
  `).join("");

  const section = document.createElement("section");
  section.className = "chapter section";
  section.id = `chapter-${i + 1}`;

  section.innerHTML = `
    <div class="chapter-side">
      <span class="chapter-number">CHAPTER ${number} / 15</span>
      <h2>${chapter.title}<br><em>${chapter.italic}</em></h2>
      <span class="chapter-kicker">${chapter.kicker}</span>
    </div>

    <div class="chapter-main">
      <p class="reveal-text">${chapter.text}</p>
      <div class="info-grid">${cards}</div>

      <div class="game-card">
        <span class="game-label">${chapter.game[0]}</span>
        <h3 class="game-title">${chapter.game[1]}</h3>
        <p class="game-description">${chapter.game[2]}</p>
        <div class="game-controls" id="game-${i}"></div>
        <div class="game-result" id="result-${i}"></div>
      </div>
    </div>
  `;

  container.appendChild(section);

  const link = document.createElement("a");
  link.className = "index-link";
  link.href = `#chapter-${i + 1}`;
  link.innerHTML = `<span>${chapter.title}</span><small>${number} ↗</small>`;
  indexLinks.appendChild(link);
});

/* =========================
   MENU
========================= */

const menu = document.getElementById("indexMenu");

document.getElementById("menuBtn").addEventListener("click", () => {
  menu.classList.add("open");
});

document.getElementById("closeMenu").addEventListener("click", () => {
  menu.classList.remove("open");
});

indexLinks.addEventListener("click", event => {
  if (event.target.closest("a")) {
    menu.classList.remove("open");
  }
});

/* =========================
   SCROLL ANIMATION
========================= */

if (window.Lenis) {
  const lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
    wheelMultiplier: 0.9
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

gsap.from(".hero h1", {
  y: 100,
  opacity: 0,
  duration: 1.4,
  ease: "power4.out"
});

gsap.from(".hero-description, .explore", {
  y: 30,
  opacity: 0,
  duration: 1,
  delay: .4,
  stagger: .15
});

gsap.utils.toArray(".chapter").forEach(section => {
  const heading = section.querySelector(".chapter-side");
  const main = section.querySelector(".chapter-main");

  gsap.from(heading, {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: section,
      start: "top 75%"
    }
  });

  gsap.from(main, {
    y: 45,
    opacity: 0,
    duration: 1,
    delay: .15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: section,
      start: "top 75%"
    }
  });

  section.querySelectorAll(".info-card").forEach((card, index) => {
    gsap.from(card, {
      y: 25,
      opacity: 0,
      duration: .65,
      delay: index * .08,
      scrollTrigger: {
        trigger: card,
        start: "top 90%"
      }
    });
  });
});

gsap.to("#progress", {
  width: "100%",
  ease: "none",
  scrollTrigger: {
    trigger: document.body,
    start: "top top",
    end: "bottom bottom",
    scrub: .3
  }
});

/* =========================
   MOTION HOVER
========================= */

if (window.Motion && window.Motion.hover) {
  document.querySelectorAll(".info-card, .game-card").forEach(card => {
    window.Motion.hover(card, () => {
      card.animate(
        [{ transform: "translateY(0)" }, { transform: "translateY(-5px)" }],
        { duration: 220, fill: "forwards" }
      );

      return () => {
        card.animate(
          [{ transform: "translateY(-5px)" }, { transform: "translateY(0)" }],
          { duration: 220, fill: "forwards" }
        );
      };
    });
  });
}

/* =========================
   MINI GAME SYSTEM
========================= */

function controls(index, html) {
  document.getElementById(`game-${index}`).innerHTML = html;
}

function result(index, message) {
  document.getElementById(`result-${index}`).textContent = message;
}

/* GAME 01 — IDENTITY */

controls(0, `<button id="identityBtn">REVEAL FACT ↗</button>`);

const facts = [
  "Nama digital: JUUNA.",
  "Project kreatif: JUUMAO.",
  "Fokus: desain dan teknologi.",
  "Media utama: perangkat Android."
];

let factIndex = 0;

document.getElementById("identityBtn").onclick = () => {
  result(0, facts[factIndex]);
  factIndex = (factIndex + 1) % facts.length;
};

/* GAME 02 — QUIZ */

controls(1, `
  <button data-answer="wrong">XI Busana 3</button>
  <button data-answer="correct">X Busana 3</button>
  <button data-answer="wrong">X Tata Boga</button>
`);

document.getElementById("game-1").onclick = event => {
  const answer = event.target.dataset.answer;
  if (!answer) return;

  result(1, answer === "correct"
    ? "Benar. Jawaban: X Busana 3."
    : "Belum tepat. Coba lagi.");
};

/* GAME 03 — SLIDER */

controls(2, `
  <input class="game-range" id="curiosity" type="range" min="0" max="100" value="50">
`);

document.getElementById("curiosity").oninput = event => {
  const value = Number(event.target.value);
  let message = "Rasa ingin tahu sedang stabil.";

  if (value < 30) message = "Mode santai.";
  if (value >= 30 && value < 70) message = "Mode eksplorasi.";
  if (value >= 70) message = "Mode penasaran maksimal.";

  result(2, `${value}% — ${message}`);
};

/* GAME 04 — COLOR LAB */

controls(3, `
  <div class="swatches">
    <button class="swatch" style="background:#c58b52" data-color="#c58b52"></button>
    <button class="swatch" style="background:#e3c47d" data-color="#e3c47d"></button>
    <button class="swatch" style="background:#8d9b86" data-color="#8d9b86"></button>
    <button class="swatch" style="background:#a4a4a4" data-color="#a4a4a4"></button>
    <button class="swatch" style="background:#b66d5b" data-color="#b66d5b"></button>
  </div>
`);

document.getElementById("game-3").onclick = event => {
  const color = event.target.dataset.color;
  if (!color) return;

  document.documentElement.style.setProperty("--orange", color);
  result(3, `Accent color changed: ${color}`);
};

/* GAME 05 — SEQUENCE */

controls(4, `
  <button data-step="1">01 — IDEA</button>
  <button data-step="2">02 — EDIT</button>
  <button data-step="3">03 — EXPORT</button>
`);

let sequence = [];

document.getElementById("game-4").onclick = event => {
  const step = event.target.dataset.step;
  if (!step) return;

  sequence.push(step);

  if (sequence.length === 3) {
    const correct = sequence.join("") === "123";
    result(4, correct ? "Sequence benar." : "Urutan belum tepat. Coba ulang.");
    sequence = [];
  } else {
    result(4, `Langkah ${sequence.length}/3 dipilih.`);
  }
};

/* GAME 06 — TERMINAL */

controls(5, `
  <input id="terminalInput" placeholder="Ketik perintah...">
  <button id="terminalBtn">ENTER ↗</button>
`);

document.getElementById("terminalBtn").onclick = () => {
  const value = document.getElementById("terminalInput").value.trim().toLowerCase();

  const messages = {
    help: "Available: create, learn, repeat.",
    create: "Ide menjadi karya melalui proses.",
    learn: "Kesalahan adalah bagian dari pembelajaran.",
    repeat: "Keep experimenting."
  };

  result(5, messages[value] || "Command tidak ditemukan. Coba: help");
};

/* GAME 07 — TYPE CHALLENGE */

controls(6, `
  <input id="typeInput" placeholder="Ketik JUUMAO">
  <button id="typeBtn">CHECK</button>
`);

document.getElementById("typeBtn").onclick = () => {
  const value = document.getElementById("typeInput").value.trim().toUpperCase();

  result(6, value === "JUUMAO"
    ? "Correct. JUUMAO unlocked."
    : "Belum benar. Periksa kembali hurufnya.");
};

/* GAME 08 — MOOD */

controls(7, `
  <button data-mood="energetic">ENERGETIC</button>
  <button data-mood="calm">CALM</button>
  <button data-mood="dark">DARK</button>
`);

const moods = {
  energetic: "Tempo cepat, energi tinggi, dan beat yang kuat.",
  calm: "Suasana tenang dengan melodi yang lebih ringan.",
  dark: "Atmosfer gelap dengan nuansa emosional."
};

document.getElementById("game-7").onclick = event => {
  const mood = event.target.dataset.mood;
  if (mood) result(7, moods[mood]);
};

/* GAME 09 — ANIME */

controls(8, `
  <button data-world="Fantasy">FANTASY</button>
  <button data-world="Adventure">ADVENTURE</button>
  <button data-world="Mystery">MYSTERY</button>
`);

document.getElementById("game-8").onclick = event => {
  const world = event.target.dataset.world;
  if (world) result(8, `Your selected world: ${world}.`);
};

/* GAME 10 — COUNTER */

let milestones = 0;

controls(9, `
  <button id="counterBtn">ADD MILESTONE +</button>
  <button id="resetCounter">RESET</button>
`);

document.getElementById("counterBtn").onclick = () => {
  milestones++;
  result(9, `Milestone counter: ${milestones}`);
};

document.getElementById("resetCounter").onclick = () => {
  milestones = 0;
  result(9, "Counter kembali ke 0.");
};

/* GAME 11 — NUMBER PUZZLE */

const secretNumber = Math.floor(Math.random() * 10) + 1;

controls(10, `
  <input id="numberInput" type="number" min="1" max="10" placeholder="1–10">
  <button id="numberBtn">GUESS</button>
`);

document.getElementById("numberBtn").onclick = () => {
  const guess = Number(document.getElementById("numberInput").value);

  if (guess === secretNumber) {
    result(10, "Benar. Kamu menemukan angka rahasia.");
  } else if (guess < secretNumber) {
    result(10, "Terlalu kecil. Coba angka lebih besar.");
  } else {
    result(10, "Terlalu besar. Coba angka lebih kecil.");
  }
};

/* GAME 12 — REACTION TEST */

controls(11, `<button id="reactionBtn">START TEST</button>`);

let reactionStart = 0;
let reactionTimer = null;
let reactionReady = false;

document.getElementById("reactionBtn").onclick = () => {
  const button = document.getElementById("reactionBtn");

  if (button.dataset.waiting === "true") {
    clearTimeout(reactionTimer);
    button.dataset.waiting = "false";
    button.textContent = "TOO EARLY";
    result(11, "Terlalu cepat. Tekan untuk mencoba lagi.");
    return;
  }

  if (reactionReady) {
    const elapsed = Math.round(performance.now() - reactionStart);
    reactionReady = false;
    button.textContent = "TRY AGAIN";
    result(11, `Waktu reaksimu: ${elapsed} ms.`);
    return;
  }

  button.textContent = "WAIT...";
  button.dataset.waiting = "true";

  const delay = 1500 + Math.random() * 2500;

  reactionTimer = setTimeout(() => {
    button.dataset.waiting = "false";
    button.textContent = "CLICK NOW!";
    button.style.background = "#526b4c";
    reactionStart = performance.now();
    reactionReady = true;
  }, delay);
};

/* GAME 13 — MEMORY GRID */

const symbols = ["◆","●","▲","■","✦","◈","○","△"];
let memoryPattern = [];
let memoryInput = [];
let memoryLocked = false;

controls(12, `
  <button id="memoryStart">START MEMORY</button>
  <div class="memory-grid" id="memoryGrid"></div>
`);

const memoryGrid = document.getElementById("memoryGrid");

symbols.forEach((symbol, i) => {
  const tile = document.createElement("button");
  tile.className = "memory-tile";
  tile.textContent = "?";
  tile.dataset.index = i;
  memoryGrid.appendChild(tile);
});

document.getElementById("memoryStart").onclick = () => {
  memoryPattern = Array.from({length: 3}, () => Math.floor(Math.random() * 8));
  memoryInput = [];
  memoryLocked = true;

  document.querySelectorAll(".memory-tile").forEach(tile => {
    tile.textContent 
