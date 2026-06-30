// ===== GLOBAL =====
let data = {};
let currentLang = "";

// ===== INIT =====
async function init() {
  try {
    data = await loadLanguageData();
    currentLang = data.language.toLowerCase();
    document.getElementById("langTitle").innerText = data.language;
    
    loadStories();
  } catch (err) {
    console.error("Error loading:", err);
  }
}

init();

// ===== LOAD STORIES =====
function loadStories() {
  const storyList = document.getElementById("storyList");
  storyList.innerHTML = "";
  
  if (!data.stories) {
    storyList.innerHTML = "<p>No stories available for this language.</p>";
    return;
  }
  
  Object.keys(data.stories).forEach(key => {
    const story = data.stories[key];
    const isCompleted = localStorage.getItem(`story_completed_${currentLang}_${key}`);
    
    const btn = document.createElement("button");
    btn.className = "story-btn";
    btn.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span style="font-size: 18px; font-weight: 600;">${story.title}</span>
        ${isCompleted ? '<span style="color: #22c55e;">✓</span>' : ''}
      </div>
      <p style="margin: 8px 0 0 0; font-size: 14px; opacity: 0.8;">${story.content.length} words</p>
    `;
    
    btn.onclick = () => {
      localStorage.setItem("currentStory", key);
      window.location.href = "storyViewer.html";
    };
    
    storyList.appendChild(btn);
  });
}
