# HebrewFlow - Hebrew & Yiddish Language Learning PWA

A Progressive Web Application (PWA) for learning Hebrew and Yiddish languages through interactive lessons, flashcards, stories, and more.

## Features

### Core Learning Features
- **Letters & Aleph-Bet** - Learn Hebrew and Yiddish alphabets with writing practice
- **Spaced Repetition Flashcards** - SM-2 algorithm for efficient vocabulary learning
- **Sentence Builder** - Construct sentences and learn grammar
- **Interactive Quiz** - Test your knowledge with multiple quiz types
- **Story Mode** - Read native stories with instant translations
- **Vocabulary Mastery** - Track word learning progress (New → Learning → Known → Mastered)

### Additional Features
- **Multilingual Compare** - Compare Hebrew and Yiddish phrases side-by-side
- **Word Search** - Search through vocabulary and characters
- **Achievements & Badges** - Gamification with streak tracking and unlockable badges
- **Progress Dashboard** - Visual progress tracking across all activities
- **PWA Support** - Install as a native app on mobile devices
- **Offline Mode** - Works without internet connection
- **Text-to-Speech** - Pronunciation using Web Speech API

## Languages Supported
- **Hebrew** (עברית) - Modern Hebrew with 22 consonants and vowel points
- **Yiddish** (ייִדיש) - Yiddish with Hebrew alphabet and unique pronunciation

## Installation

### Local Development
1. Clone or download the HebrewFlow folder
2. Open `index.html` in a web browser
3. No build process required - runs directly in the browser

### PWA Installation
1. Open HebrewFlow in a supported browser (Chrome, Edge, Safari)
2. Click the "Install Web App" banner when prompted
3. Or use browser menu to "Add to Home Screen"
4. The app will be installed as a standalone application

## File Structure

```
HebrewFlow/
├── index.html              # Main dashboard
├── config.js               # Configuration and language loading
├── progress.js             # Progress tracking, SRS, badges
├── style.css               # Styling with Hebrew font support
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker for offline mode
├── data/
│   ├── hebrew.json         # Hebrew language data
│   └── yiddish.json        # Yiddish language data
├── audio/                  # Audio pronunciation files
├── images/                 # PWA icons and images
├── characters.html/js      # Alphabet learning
├── viewer.html/script.js   # Character detail viewer
├── flashcards.html/js      # Spaced repetition flashcards
├── quiz.html/js            # Interactive quizzes
├── stories.html/js         # Story listing
├── storyViewer.html/js     # Story reader
├── sentence.html/js        # Sentence builder
├── vocabulary.html         # Vocabulary management
├── achievements.html       # Badges and achievements
├── compare.html            # Multilingual comparison
├── search.html/js          # Word search
├── language.html/js        # Language selection
└── contact.html            # Contact form
```

## Data Structure

Each language JSON file contains:
- **consonants** - Alphabet letters with examples
- **vowelSigns** - Vowel point combinations
- **vocabulary** - Word list with pronunciations and meanings
- **sentences** - Example sentences for sentence builder
- **stories** - Interactive stories with translations

## Usage

### First Time Setup
1. Open the app and select your language (Hebrew or Yiddish)
2. Start with "Letters & Aleph-Bet" to learn the alphabet
3. Use flashcards to memorize vocabulary
4. Practice with quizzes and sentence builder
5. Read stories to improve comprehension

### Daily Learning
- The app tracks your learning streak
- Review due flashcards daily using spaced repetition
- Complete stories to unlock achievements
- Monitor progress on the dashboard

## Technical Details

### Technologies Used
- **Vanilla JavaScript** - No frameworks required
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS variables
- **LocalStorage** - Data persistence
- **Web Speech API** - Text-to-speech pronunciation
- **Service Worker** - Offline PWA support

### Browser Compatibility
- Chrome/Edge (recommended)
- Firefox
- Safari (iOS PWA support)
- Samsung Internet

### Storage
- All progress stored in localStorage
- No backend required
- Data persists across sessions
- Export/import functionality available

## Customization

### Adding New Languages
1. Create a new JSON file in the `data/` folder
2. Follow the existing data structure
3. Add the language to `language.html`
4. Update language codes in `script.js` if needed

### Modifying Content
- Edit JSON files to add vocabulary, sentences, or stories
- Update badge requirements in `progress.js`
- Modify styling in `style.css`

## Troubleshooting

### PWA Not Installing
- Ensure you're using a supported browser
- Check that the site is served over HTTPS (or localhost)
- Verify manifest.json is correctly configured

### Audio Not Playing
- Check browser support for Web Speech API
- Ensure volume is not muted
- Try a different browser

### Progress Not Saving
- Check that localStorage is enabled in browser
- Clear browser cache and try again
- Check browser console for errors

## License

This project is based on IndieFlow and is available for educational purposes.

## Credits

- Inspired by IndieFlow Indian Languages Learning PWA
- Hebrew and Yiddish language data compiled from various educational sources
- PWA features following modern web standards

## Support

For issues, questions, or feedback, use the Contact Support form within the app.

---

**Happy Learning! 🎓✡️**
