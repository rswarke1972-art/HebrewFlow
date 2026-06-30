// ===== GLOBAL =====
let data = {};
let storyKey = localStorage.getItem("currentStory");
let story = null;

// ===== INIT =====
async function init() {
  try {
    data = await loadLanguageData();
    loadStory();
  } catch (err) {
    console.error("Error loading story:", err);
  }
}

init();

function loadStory() {
  const container = document.getElementById("storyContainer");

  const story = data.stories?.[storyKey];

  if (!story || !story.content) {
    container.innerHTML = "<p>Story not found ❌</p>";
    return;
  }

  document.getElementById("storyTitle").innerText =
    story.title || "Story";

  container.innerHTML = "";

  story.content.forEach((wordObj) => {
    const span = document.createElement("span");
    span.className = "word";
    span.innerText = wordObj.word;

    span.onclick = (e) => {
      e.stopPropagation();

      localStorage.setItem("learned_" + wordObj.word, "true");

      showPopup(span, wordObj);
      span.classList.add("learned");
    };

    if (localStorage.getItem("learned_" + wordObj.word)) {
      span.classList.add("learned");
    }

    container.appendChild(span);

    // line break after punctuation
    if ([".", "।", "?", "!"].includes(wordObj.word)) {
      container.appendChild(document.createElement("br"));
    }
  });

  updateProgress(story);
}

// ===== POPUP =====
function showPopup(element, wordObj) {
  const popup = document.getElementById("popup");

  if (!popup) return;

  popup.innerHTML = `
    <strong>${wordObj.word || ""}</strong><br>
    <span style="color:#38bdf8;">${wordObj.sound || ""}</span><br>
    ${wordObj.meaning || ""}
  `;

  popup.style.display = "block";

  const rect = element.getBoundingClientRect();

  popup.style.left = `${rect.left + rect.width / 2}px`;
  popup.style.top = `${rect.top - 10}px`;
  popup.style.transform = "translate(-50%, -100%)";
}

// ===== CLOSE POPUP =====
document.addEventListener("click", function(e) {
  if (!e.target.classList.contains("word")) {
    const popup = document.getElementById("popup");
    if (popup) popup.style.display = "none";
  }
});

function updateProgress(story) {
  let total = story.content.length;
  if (total === 0) return;

  let learned = story.content.filter(w =>
    localStorage.getItem("learned_" + w.word)
  ).length;

  let percent = Math.floor((learned / total) * 100);

  const progText = document.getElementById("progress");
  if (progText) {
    progText.innerText = `Progress: ${percent}%`;
  }

  const progBar = document.getElementById("progressBar");
  if (progBar) {
    progBar.style.width = `${percent}%`;
  }

  // Mark story as completed if all words clicked
  if (percent >= 100) {
    const lang = localStorage.getItem("language") || "hebrew";
    localStorage.setItem(`story_completed_${lang}_${storyKey}`, "true");
  }
}

function markComplete() {
  const lang = localStorage.getItem("language") || "hebrew";
  localStorage.setItem(`story_completed_${lang}_${storyKey}`, "true");
  
  // Mark all words as learned
  if (story && story.content) {
    story.content.forEach(wordObj => {
      localStorage.setItem("learned_" + wordObj.word, "true");
    });
  }
  
  loadStory();
  checkAndUnlockBadges();
  showToast("🎉 Story completed!");
}
