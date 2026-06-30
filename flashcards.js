// ===== GLOBAL =====
let data = {};
let currentLang = "";
let currentDeck = "characters";
let reviewQueue = [];
let currentCard = null;

// ===== INIT =====
async function init() {
  try {
    data = await loadLanguageData();
    currentLang = data.language.toLowerCase();
    document.getElementById("langTitle").innerText = data.language;
    
    // Load saved deck preference
    const savedDeck = localStorage.getItem("flashcardDeck");
    if (savedDeck) {
      currentDeck = savedDeck;
    }
    
    updateDeckButtons();
    loadReviewQueue();
  } catch (err) {
    console.error("Error loading:", err);
  }
}

init();

// ===== DECK SELECTION =====
function selectDeck(deck) {
  currentDeck = deck;
  localStorage.setItem("flashcardDeck", deck);
  updateDeckButtons();
  loadReviewQueue();
}

function updateDeckButtons() {
  const btnChars = document.getElementById("btnChars");
  const btnVocab = document.getElementById("btnVocab");
  
  if (currentDeck === "characters") {
    btnChars.style.background = "#3b82f6";
    btnChars.style.color = "white";
    btnVocab.style.background = "rgba(30, 41, 59, 0.6)";
    btnVocab.style.color = "var(--text-primary)";
  } else {
    btnVocab.style.background = "#3b82f6";
    btnVocab.style.color = "white";
    btnChars.style.background = "rgba(30, 41, 59, 0.6)";
    btnChars.style.color = "var(--text-primary)";
  }
}

// ===== LOAD REVIEW QUEUE =====
function loadReviewQueue() {
  reviewQueue = [];
  
  if (currentDeck === "characters") {
    // Load consonants
    if (data.consonants) {
      data.consonants.forEach(con => {
        const key = con.full;
        const card = getSRSCard(currentLang, key);
        if (!card || card.nextReview <= Date.now()) {
          reviewQueue.push({
            key: key,
            type: "character",
            front: con.full,
            back: {
              native: con.full,
              pronunciation: con.sound,
              meaning: con.examples?.full?.meaning || ""
            }
          });
        }
      });
    }
  } else if (currentDeck === "vocabulary") {
    // Load vocabulary
    if (data.vocabulary) {
      data.vocabulary.forEach(vocab => {
        const key = vocab.word;
        const card = getSRSCard(currentLang, key);
        if (!card || card.nextReview <= Date.now()) {
          reviewQueue.push({
            key: key,
            type: "vocabulary",
            front: vocab.word,
            back: {
              native: vocab.word,
              pronunciation: vocab.sound,
              meaning: vocab.meaning
            }
          });
        }
      });
    }
  }
  
  updateMetrics();
  showNextCard();
}

// ===== UPDATE METRICS =====
function updateMetrics() {
  const dueCount = reviewQueue.length;
  document.getElementById("dueCount").innerText = dueCount;
  document.getElementById("remainingCount").innerText = dueCount;
}

// ===== SHOW NEXT CARD =====
function showNextCard() {
  const flashcardArea = document.getElementById("flashcardArea");
  const emptyState = document.getElementById("emptyState");
  
  if (reviewQueue.length === 0) {
    flashcardArea.style.display = "none";
    emptyState.style.display = "block";
    return;
  }
  
  flashcardArea.style.display = "block";
  emptyState.style.display = "none";
  
  currentCard = reviewQueue[0];
  
  // Reset card state
  document.getElementById("cardFront").style.display = "flex";
  document.getElementById("cardBack").style.display = "none";
  document.getElementById("gradeArea").style.display = "none";
  
  // Set front
  document.getElementById("frontDisplay").innerText = currentCard.front;
  
  // Set back
  document.getElementById("backNative").innerText = currentCard.back.native;
  document.getElementById("backPronunciation").innerText = currentCard.back.pronunciation;
  document.getElementById("backMeaning").innerText = currentCard.back.meaning;
}

// ===== REVEAL CARD =====
function revealCard(event) {
  event.stopPropagation();
  document.getElementById("cardFront").style.display = "none";
  document.getElementById("cardBack").style.display = "flex";
  document.getElementById("gradeArea").style.display = "flex";
}

// ===== PLAY CARD AUDIO =====
function playCardAudio(event) {
  event.stopPropagation();
  const text = currentCard.back.native;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = currentLang === "hebrew" ? "he-IL" : "he-IL";
  speechSynthesis.speak(utterance);
}

// ===== SUBMIT GRADE =====
function submitGrade(quality) {
  if (!currentCard) return;
  
  // Update SRS card
  updateSRSCard(currentLang, currentCard.key, quality);
  
  // Update word mastery
  if (currentCard.type === "vocabulary") {
    if (quality >= 3) {
      updateWordMastery(currentLang, currentCard.key, "correct");
    } else {
      updateWordMastery(currentLang, currentCard.key, "incorrect");
    }
  }
  
  // Remove from queue
  reviewQueue.shift();
  
  // Update metrics and show next
  updateMetrics();
  showNextCard();
}

// ===== RESET REVIEW HISTORY =====
function resetReviewHistory() {
  if (!confirm("Are you sure you want to reset all review history? This will make all cards due for review.")) {
    return;
  }
  
  // Clear all SRS cards for current language and deck
  const prefix = `srs_${currentLang}_`;
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (key.startsWith(prefix)) {
      localStorage.removeItem(key);
    }
  }
  
  loadReviewQueue();
}
