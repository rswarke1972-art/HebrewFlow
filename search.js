// ===== GLOBAL =====
let data = {};
let currentLang = "";

// ===== INIT =====
async function init() {
  try {
    data = await loadLanguageData();
    currentLang = data.language.toLowerCase();
    document.getElementById("langTitle").innerText = data.language;
  } catch (err) {
    console.error("Error loading:", err);
  }
}

init();

// ===== PERFORM SEARCH =====
function performSearch() {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";
  
  if (!query) {
    resultsDiv.innerHTML = "<p>Please enter a search term.</p>";
    return;
  }
  
  let results = [];
  
  // Search in vocabulary
  if (data.vocabulary) {
    data.vocabulary.forEach(vocab => {
      if (vocab.word.toLowerCase().includes(query) || 
          vocab.sound.toLowerCase().includes(query) ||
          vocab.meaning.toLowerCase().includes(query)) {
        results.push({
          type: "vocabulary",
          word: vocab.word,
          sound: vocab.sound,
          meaning: vocab.meaning
        });
      }
    });
  }
  
  // Search in consonants
  if (data.consonants) {
    data.consonants.forEach(con => {
      if (con.full.toLowerCase().includes(query) || 
          con.sound.toLowerCase().includes(query)) {
        results.push({
          type: "character",
          word: con.full,
          sound: con.sound,
          meaning: con.examples?.full?.meaning || ""
        });
      }
    });
  }
  
  // Display results
  if (results.length === 0) {
    resultsDiv.innerHTML = "<p>No results found.</p>";
    return;
  }
  
  results.forEach(result => {
    const card = document.createElement("div");
    card.className = "result-card";
    card.innerHTML = `
      <h2>${result.word}</h2>
      <p>${result.sound} - ${result.meaning}</p>
      <small>${result.type}</small>
    `;
    resultsDiv.appendChild(card);
  });
}
