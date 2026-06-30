// ===== GLOBAL =====
let data = {};
let currentLang = "";
let quizType = localStorage.getItem("quizType") || "charToSound";
let score = 0;
let total = 0;
let streak = 0;
let currentQuestion = null;
let options = [];

// ===== INIT =====
async function init() {
  try {
    data = await loadLanguageData();
    currentLang = data.language.toLowerCase();
    document.getElementById("langTitle").innerText = data.language;
    
    // Highlight active quiz type button
    const buttons = document.querySelectorAll(".quiz-types button");
    buttons.forEach(btn => {
      if (btn.onclick.toString().includes(quizType)) {
        btn.style.background = "#3b82f6";
        btn.style.color = "white";
      }
    });
    
    generateQuestion();
  } catch (err) {
    console.error("Error loading:", err);
  }
}

init();

// ===== GENERATE QUESTION =====
function generateQuestion() {
  options = [];
  
  if (quizType === "charToSound" || quizType === "soundToChar") {
    // Character questions
    if (data.consonants && data.consonants.length > 0) {
      const randomIndex = Math.floor(Math.random() * data.consonants.length);
      currentQuestion = data.consonants[randomIndex];
      
      // Generate wrong options
      const allChars = [...data.consonants];
      const wrongOptions = allChars.filter(c => c.full !== currentQuestion.full);
      shuffleArray(wrongOptions);
      
      options = [currentQuestion, ...wrongOptions.slice(0, 3)];
      shuffleArray(options);
    }
  } else if (quizType === "wordToMeaning" || quizType === "meaningToWord") {
    // Vocabulary questions
    if (data.vocabulary && data.vocabulary.length > 0) {
      const randomIndex = Math.floor(Math.random() * data.vocabulary.length);
      currentQuestion = data.vocabulary[randomIndex];
      
      // Generate wrong options
      const allVocab = [...data.vocabulary];
      const wrongOptions = allVocab.filter(v => v.word !== currentQuestion.word);
      shuffleArray(wrongOptions);
      
      options = [currentQuestion, ...wrongOptions.slice(0, 3)];
      shuffleArray(options);
    }
  } else if (quizType === "soundToCharAudio") {
    // Audio questions
    if (data.consonants && data.consonants.length > 0) {
      const randomIndex = Math.floor(Math.random() * data.consonants.length);
      currentQuestion = data.consonants[randomIndex];
      
      // Generate wrong options
      const allChars = [...data.consonants];
      const wrongOptions = allChars.filter(c => c.full !== currentQuestion.full);
      shuffleArray(wrongOptions);
      
      options = [currentQuestion, ...wrongOptions.slice(0, 3)];
      shuffleArray(options);
    }
  }
  
  displayQuestion();
}

// ===== DISPLAY QUESTION =====
function displayQuestion() {
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const resultEl = document.getElementById("result");
  const nextBtn = document.getElementById("nextBtn");
  
  resultEl.innerText = "";
  nextBtn.style.display = "none";
  
  if (quizType === "charToSound") {
    questionEl.innerText = currentQuestion.full;
    optionsEl.innerHTML = options.map(opt => 
      `<button onclick="checkAnswer('${opt.full}')">${opt.sound}</button>`
    ).join("");
  } else if (quizType === "soundToChar") {
    questionEl.innerText = currentQuestion.sound;
    optionsEl.innerHTML = options.map(opt => 
      `<button onclick="checkAnswer('${opt.full}')">${opt.full}</button>`
    ).join("");
  } else if (quizType === "wordToMeaning") {
    questionEl.innerText = currentQuestion.word;
    optionsEl.innerHTML = options.map(opt => 
      `<button onclick="checkAnswer('${opt.word}')">${opt.meaning}</button>`
    ).join("");
  } else if (quizType === "meaningToWord") {
    questionEl.innerText = currentQuestion.meaning;
    optionsEl.innerHTML = options.map(opt => 
      `<button onclick="checkAnswer('${opt.word}')">${opt.word}</button>`
    ).join("");
  } else if (quizType === "soundToCharAudio") {
    questionEl.innerText = "🔊 Listen and choose";
    optionsEl.innerHTML = options.map(opt => 
      `<button onclick="checkAnswer('${opt.full}')">${opt.full}</button>`
    ).join("");
    
    // Auto-play audio
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(currentQuestion.full);
      utterance.lang = currentLang === "hebrew" ? "he-IL" : "he-IL";
      speechSynthesis.speak(utterance);
    }, 500);
  }
}

// ===== CHECK ANSWER =====
function checkAnswer(answer) {
  const resultEl = document.getElementById("result");
  const nextBtn = document.getElementById("nextBtn");
  const optionsEl = document.getElementById("options");
  
  total++;
  let isCorrect = false;
  
  if (quizType === "charToSound" || quizType === "soundToChar" || quizType === "soundToCharAudio") {
    isCorrect = answer === currentQuestion.full;
  } else {
    isCorrect = answer === currentQuestion.word;
  }
  
  if (isCorrect) {
    score++;
    streak++;
    resultEl.innerText = "✓ Correct!";
    resultEl.style.color = "#22c55e";
    
    // Update word mastery for vocabulary
    if (quizType === "wordToMeaning" || quizType === "meaningToWord") {
      updateWordMastery(currentLang, currentQuestion.word, "correct");
    }
  } else {
    streak = 0;
    resultEl.innerText = `✗ Wrong! The answer was: ${quizType === "wordToMeaning" || quizType === "meaningToWord" ? currentQuestion.meaning : currentQuestion.full}`;
    resultEl.style.color = "#ef4444";
  }
  
  // Update score display
  document.getElementById("score").innerText = `Score: ${score}`;
  
  // Update accuracy
  const accuracy = Math.round((score / total) * 100);
  document.getElementById("quizAccuracy").innerText = `Accuracy: ${accuracy}%`;
  
  // Update streak display
  if (streak > 0) {
    document.getElementById("quizStreak").style.display = "inline";
    document.getElementById("quizStreak").innerText = `🔥 Streak: ${streak}`;
  } else {
    document.getElementById("quizStreak").style.display = "none";
  }
  
  // Disable all options
  const buttons = optionsEl.querySelectorAll("button");
  buttons.forEach(btn => btn.disabled = true);
  
  // Show next button
  nextBtn.style.display = "block";
  
  // Track quiz progress
  localStorage.setItem("quiz_high_score", Math.max(score, parseInt(localStorage.getItem("quiz_high_score") || 0)));
  localStorage.setItem("quizzes_taken", parseInt(localStorage.getItem("quizzes_taken") || 0) + 1);
  
  checkAndUnlockBadges();
}

// ===== NEXT QUESTION =====
function nextQuestion() {
  generateQuestion();
}

// ===== SHUFFLE ARRAY =====
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}
