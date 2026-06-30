function selectLang(lang) {
  localStorage.setItem("language", lang);

  // reset sentence position
  localStorage.setItem("sentenceIndex", 0);

  // go to main app
  window.location.href = "index.html";
}
