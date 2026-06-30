// ===== GLOBAL =====
let data = {};
let charObj = JSON.parse(localStorage.getItem("character"));
let type = localStorage.getItem("type");
let currentLang = "";

// ===== INIT =====
async function init() {
  try {
    data = await loadLanguageData();

    currentLang = data.language.toLowerCase();

    console.log("Data loaded:", data);
    console.log("Character:", charObj);

    // 🎵 LOAD MUSIC AFTER DATA IS READY
    if (typeof loadMusic === "function") {
      loadMusic();
    }

    if (!charObj) {
      document.getElementById("charDisplay").innerText = "No character selected";
      return;
    }

    loadCharacter(charObj);
    initCanvas();

    // Progress and Badge Tracking (Step 2)
    const charName = charObj.char || charObj.full || charObj.sound;
    if (charName) {
      localStorage.setItem(`visited_${currentLang}_${charName}`, "true");
      if (typeof checkAndUnlockBadges === "function") {
        checkAndUnlockBadges();
      }
    }

  } catch (err) {
    console.error("Error loading:", err);
  }
}

init();

// ===== LOAD CHARACTER =====
function loadCharacter(obj) {
  document.getElementById("charDisplay").innerText =
    obj.char || obj.full;

  document.getElementById("infoDisplay").innerText =
    obj.sound || "";

  // Set tracing guide character
  const traceRef = document.getElementById("canvasTraceRef");
  if (traceRef) {
    traceRef.innerText = obj.char || obj.full;
  }

  let html = "";

  // ===== CONSONANT =====
  if (type === "consonant") {
    html = `
      <h3>Consonant</h3>

      <p class="big">${obj.full}</p>

      ${renderExample(obj.examples?.full)}
    `;
  }

  // ===== UYIRMEI =====
  else if (type === "uyirmei") {
    html = `
      <h3>Combination</h3>

      <p class="big">${obj.char}</p>

      <p>${obj.base} + ${obj.vowel}</p>

      <p>${obj.sound}</p>
    `;
  }

  document.getElementById("details").innerHTML = html;

  renderSVG(obj.char || obj.full);
}

function renderExample(example) {
  if (!example) return "";

  return `
    <div class="form-box">
      <h4>Example</h4>
      <p class="big">${example.word || "-"}</p>
      <p>
        <small>
          ${example.sound || ""} 
          ${example.meaning ? " - " + example.meaning : ""}
        </small>
      </p>
    </div>
  `;
}
// ===== SVG =====
function renderSVG(char) {
  let svg = document.getElementById("character");

  if (!svg) return;

  svg.innerHTML = `
    <text x="50%" y="50%" text-anchor="middle"
      dominant-baseline="middle" font-size="100">
      ${char}
    </text>
  `;
}

// ===== SOUND =====
function playSound(customText = null) {
  let textToSpeak = customText || charObj?.char || charObj?.full || charObj?.sound;
  if (!textToSpeak) return;

  // Let's filter out non-speech characters if necessary, but native script is perfect
  const utterance = new SpeechSynthesisUtterance(textToSpeak);

  // Speed selection
  const speedEl = document.getElementById("speedRange");
  if (speedEl) {
    utterance.rate = parseFloat(speedEl.value);
  } else {
    utterance.rate = 1.0;
  }

  // Language mapping
  const langMap = {
    hebrew: "he-IL",
    yiddish: "he-IL"
  };

  utterance.lang = langMap[currentLang] || "en-US";

  // Attempt to fetch local voice lists
  if (typeof speechSynthesis !== "undefined") {
    const voices = speechSynthesis.getVoices();
    const matchedVoice = voices.find(v => v.lang.toLowerCase().includes(utterance.lang.toLowerCase()));
    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }
  }

  speechSynthesis.speak(utterance);
}

// ===== LANGUAGE TOGGLE =====
function toggleLang() {
  const select = document.getElementById("languageSelect");

  if (select.style.display === "none") {
    select.style.display = "block";
  } else {
    select.style.display = "none";
  }
}

// ===== CANVAS WRITING PRACTICE IMPLEMENTATION =====
let canvas, ctx, drawing = false;

function initCanvas() {
  canvas = document.getElementById("writingCanvas");
  if (!canvas) return;

  ctx = canvas.getContext("2d");
  ctx.strokeStyle = "#22c55e"; // premium neon green path
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Mouse events
  canvas.addEventListener("mousedown", startDrawing);
  canvas.addEventListener("mousemove", draw);
  canvas.addEventListener("mouseup", stopDrawing);
  canvas.addEventListener("mouseleave", stopDrawing);

  // Touch events
  canvas.addEventListener("touchstart", startDrawingTouch, { passive: false });
  canvas.addEventListener("touchmove", drawTouch, { passive: false });
  canvas.addEventListener("touchend", stopDrawing);
}

function startDrawing(e) {
  drawing = true;
  ctx.beginPath();
  const rect = canvas.getBoundingClientRect();
  ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
}

function draw(e) {
  if (!drawing) return;
  const rect = canvas.getBoundingClientRect();
  ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
  ctx.stroke();
}

function stopDrawing() {
  drawing = false;
  ctx.closePath();
}

function startDrawingTouch(e) {
  e.preventDefault();
  drawing = true;
  ctx.beginPath();
  const rect = canvas.getBoundingClientRect();
  const touch = e.touches[0];
  ctx.moveTo(touch.clientX - rect.left, touch.clientY - rect.top);
}

function drawTouch(e) {
  e.preventDefault();
  if (!drawing) return;
  const rect = canvas.getBoundingClientRect();
  const touch = e.touches[0];
  ctx.lineTo(touch.clientX - rect.left, touch.clientY - rect.top);
  ctx.stroke();
}

function clearCanvas() {
  if (!canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function toggleTraceRef() {
  const ref = document.getElementById("canvasTraceRef");
  const btn = document.getElementById("toggleTraceBtn");
  if (ref && btn) {
    if (ref.style.display === "none") {
      ref.style.display = "block";
      btn.innerText = "Hide Guide";
      btn.style.background = "#3b82f6";
    } else {
      ref.style.display = "none";
      btn.innerText = "Show Guide";
      btn.style.background = "#4b5563";
    }
  }
}
