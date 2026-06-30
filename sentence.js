// ===== GLOBAL =====
let data = {};
let currentLang = "";
let currentSentence = null;
let sentenceIndex = 0;
let selectedWords = [];

// ===== INIT =====
async function init() {
  try {
    data = await loadLanguageData();
    currentLang = data.language.toLowerCase();
    document.getElementById("langTitle").innerText = data.language;
    
    sentenceIndex = parseInt(localStorage.getItem("sentenceIndex")) || 0;
    loadSentence();
  } catch (err) {
    console.error("Error loading:", err);
  }
}

init();

// ===== LOAD SENTENCE =====
function loadSentence() {
  if (!data.sentences || data.sentences.length === 0) {
    document.getElementById("sentenceDisplay").innerHTML = "<span style='opacity: 0.5;'>No sentences available</span>";
    return;
  }
  
  currentSentence = data.sentences[sentenceIndex % data.sentences.length];
  selectedWords = [];
  
  updateDisplay();
  loadWordBank();
}

// ===== LOAD WORD BANK =====
function loadWordBank() {
  const wordBank = document.getElementById("wordBank");
  wordBank.innerHTML = "";
  
  // Shuffle words
  const shuffledWords = [...currentSentence.words];
  shuffleArray(shuffledWords);
  
  shuffledWords.forEach(word => {
    const btn = document.createElement("button");
    btn.innerText = word;
    btn.onclick = () => selectWord(word, btn);
    wordBank.appendChild(btn);
  });
}

// ===== SELECT WORD =====
function selectWord(word, btn) {
  if (selectedWords.includes(word)) return;
  
  selectedWords.push(word);
  btn.disabled = true;
  updateDisplay();
}

// ===== UPDATE DISPLAY =====
function updateDisplay() {
  const display = document.getElementById("sentenceDisplay");
  
  if (selectedWords.length === 0) {
    display.innerHTML = "<span style='opacity: 0.5;'>Drag words here to build a sentence</span>";
  } else {
    display.innerHTML = selectedWords.map(word => 
      `<span class="word" onclick="removeWord('${word}')">${word}</span>`
    ).join("");
  }
}

// ===== REMOVE WORD =====
function removeWord(word) {
  const index = selectedWords.indexOf(word);
  if (index > -1) {
    selectedWords.splice(index, 1);
    updateDisplay();
    
    // Re-enable button in word bank
    const wordBank = document.getElementById("wordBank");
    const buttons = wordBank.querySelectorAll("button");
    buttons.forEach(btn => {
      if (btn.innerText === word) {
        btn.disabled = false;
      }
    });
  }
}

// ===== CHECK SENTENCE =====
function checkSentence() {
  const result = document.getElementById("result");
  const correct = selectedWords.join(" ") === currentSentence.words.join(" ");
  
  if (correct) {
    result.innerText = "✓ Correct!";
    result.style.color = "#22c55e";
    
    // Mark words as learned
    currentSentence.words.forEach(word => {
      updateWordMastery(currentLang, word, "correct");
    });
    
    checkAndUnlockBadges();
  } else {
    result.innerText = `✗ Try again!`;
    result.style.color = "#ef4444";
  }
}

// ===== RESET SENTENCE =====
function resetSentence() {
  selectedWords = [];
  updateDisplay();
  loadWordBank();
  document.getElementById("result").innerText = "";
}

// ===== NEXT SENTENCE =====
function nextSentence() {
  sentenceIndex++;
  localStorage.setItem("sentenceIndex", sentenceIndex);
  document.getElementById("result").innerText = "";
  loadSentence();
}

// ===== SHUFFLE ARRAY =====
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
