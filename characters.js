// ===== GLOBAL =====
let data = {};
let currentLang = "";

// ===== SAVE SCROLL =====
window.addEventListener("scroll", () => {
  localStorage.setItem("scrollPosition", window.scrollY);
});

// ===== INIT =====
async function init() {
  try {
    data = await loadLanguageData();

    // 🔥 detect language key (important)
    currentLang = data.language.toLowerCase();

    document.getElementById("langTitle").innerText = data.language;

    loadConsonants();
    loadUyirmei();

  } catch (err) {
    console.error("Error loading language:", err);
  }
}

init();

// ===== LOAD CONSONANTS =====
function loadConsonants() {
  let div = document.getElementById("consonantList");
  div.innerHTML = "";

  // 🔥 if consonants not present
  if (!data.consonants || data.consonants.length === 0) {
    div.innerHTML = `<p>No consonants available for ${data.language}</p>`;
    return;
  }

  data.consonants.forEach((con, index) => {
    let btn = createButton(con.full, con, index, "consonant");
    div.appendChild(btn);
  });

  restoreScrollPosition();
}

function generateUyirmei() {
  const consonants = data.consonants;
  const vowelSigns = data.vowelSigns;

  let combinations = [];

  consonants.forEach(con => {

    // ✅ ADD PURE CONSONANT
    let pure = con.full;

    combinations.push({
      char: pure,
      base: con.full,
      vowel: "",
      sound: con.sound
    });

    // ✅ NORMAL COMBINATIONS
    Object.entries(vowelSigns).forEach(([vowel, sign]) => {

      let combined = con.full + sign;

      combinations.push({
        char: combined,
        base: con.full,
        vowel: vowel,
        sound: con.sound + vowel
      });

    });

  });

  return combinations;
}

function loadUyirmei() {
  const div = document.getElementById("uyirmeiSection");

  // ❌ hide if not available
  if (!data.vowelSigns || !data.consonants) {
    if (div) div.style.display = "none";
    return;
  }

  div.style.display = "block";

  const listDiv = document.getElementById("uyirmeiList");
  listDiv.innerHTML = "";

  const list = generateUyirmei();

  list.forEach(item => {
    let btn = document.createElement("button");
    btn.className = "char-btn";
    btn.innerText = item.char;

    btn.onclick = () => {
      localStorage.setItem("character", JSON.stringify(item));
      localStorage.setItem("type", "uyirmei");
const currentLanguage = localStorage.getItem("language") || "hebrew";

      window.location.href = `viewer.html?lang=${currentLanguage}`;
    };

    listDiv.appendChild(btn);
  });
}

// ===== CREATE BUTTON =====
function createButton(text, obj, index, type) {
  let btn = document.createElement("button");
  btn.className = "char-btn";
  btn.innerText = text;

  btn.onclick = () => {
    localStorage.setItem("character", JSON.stringify(obj));
    localStorage.setItem("lastIndex", index);
    localStorage.setItem("type", type);

    // 🔥 FIX: language-specific visited tracking
    localStorage.setItem(`visited_${currentLang}_${text}`, "true");

    window.location.href = "viewer.html";
  };

  // 🔥 FIX: language-specific highlight
  if (localStorage.getItem(`visited_${currentLang}_${text}`)) {
    btn.style.background = "#22c55e";
    btn.style.color = "black";
  }

  return btn;
}

// ===== RESTORE SCROLL =====
function restoreScrollPosition() {
  setTimeout(() => {
    const lastIndex = localStorage.getItem("lastIndex");

    if (lastIndex !== null) {
      const buttons = document.querySelectorAll(".char-btn");
      const target = buttons[lastIndex];

      if (target) {
        target.scrollIntoView({
          behavior: "auto",
          block: "center"
        });
        return;
      }
    }

    const scrollPosition = localStorage.getItem("scrollPosition");
    if (scrollPosition) {
      window.scrollTo(0, parseInt(scrollPosition));
    }
  }, 100);
}

function goBack() {
  window.history.back();
}
