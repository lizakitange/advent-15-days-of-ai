# 🎮 Framework Quest - Interactive Framework Selector

**Version:** 1.0 MVP
**Status:** Ready for Testing
**Last Updated:** December 11, 2025

## Overview

Framework Quest transforms the framework selection process into an interactive retro pixel game experience. Users navigate through framework selection using keyboard/mouse controls in a nostalgic 8-bit aesthetic.

### Core Features (MVP)

✅ **Complete:**
- Retro pixel art aesthetic (8-bit style)
- Three interactive question screens
- Keyboard and mouse/touch controls
- Framework recommendation engine (BUILD vs CRISP)
- Result screen with stats and animations
- LocalStorage persistence
- Responsive design (desktop, tablet, mobile)
- Settings menu
- Template copying to clipboard

🔄 **Coming in Future Phases:**
- Camera-based head tracking with TensorFlow.js
- Chiptune background music and sound effects
- Advanced pixel art animations
- Calibration system for camera
- Analytics tracking
- Comparison view between frameworks

## Quick Start

### Running Locally

1. **Clone the repository:**
   ```bash
   cd framework-quest
   ```

2. **Open in browser:**
   - Simply open `index.html` in a modern web browser
   - Or use a local server:
     ```bash
     # Python 3
     python -m http.server 8000

     # Node.js (with http-server)
     npx http-server -p 8000
     ```

3. **Play the game:**
   - Navigate to `http://localhost:8000`
   - Use arrow keys (← →) to select doors
   - Press Space or Enter to confirm selection
   - Complete all 3 questions to get your framework recommendation

### Browser Support

- ✅ Chrome 90+ (recommended)
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ Mobile browsers (limited features)

## Project Structure

```
framework-quest/
├── index.html                 # Main HTML file
├── styles/
│   ├── reset.css             # CSS reset
│   ├── variables.css         # Design system (colors, spacing, etc.)
│   ├── typography.css        # Font styles
│   ├── components.css        # Reusable UI components
│   ├── game.css              # Game-specific styles
│   ├── animations.css        # Animation keyframes
│   └── responsive.css        # Media queries for responsiveness
├── scripts/
│   ├── config.js             # Game configuration and constants
│   ├── state.js              # State management system
│   ├── storage.js            # LocalStorage wrapper
│   ├── decision-logic.js     # Framework recommendation engine
│   ├── ui.js                 # UI rendering
│   ├── controls.js           # Input handling (keyboard/mouse/touch)
│   ├── audio.js              # Audio system (stub)
│   ├── animations.js         # Animation helpers
│   ├── game.js               # Core game logic
│   └── main.js               # Application entry point
├── assets/
│   ├── sprites/              # Pixel art sprites (future)
│   ├── music/                # Background music (future)
│   └── sfx/                  # Sound effects (future)
└── README.md                 # This file
```

## How It Works

### Game Flow

1. **Title Screen**
   - User sees retro-styled title
   - Click "START" to begin

2. **Question 1: Task Type**
   - "What's your quest today?"
   - Quick Mission vs Detailed Quest

3. **Question 2: Context Level**
   - "How much backstory needed?"
   - Epic Lore vs Quick Start

4. **Question 3: Specificity Level**
   - "How precise must it be?"
   - Exact Specs vs Flow Freely

5. **Result Screen**
   - Shows recommended framework (BUILD or CRISP)
   - Displays stats, path visualization, and badge
   - Copy template button

### Decision Logic

The game uses a weighted scoring system to recommend the appropriate framework:

**Positive scores favor BUILD:**
- Detailed task: +3
- High context needed: +3
- High specificity: +2

**Negative scores favor CRISP:**
- Quick task: -3
- Low context needed: -3
- Low specificity: -1

**Final determination:**
- Score > 0 → BUILD
- Score ≤ 0 → CRISP
- Score = 0 → BUILD (default)

### Templates

**BUILD Template:**
```
Background: [Set the scene...]
User: [Who are you?...]
Instructions: [What exactly do you want...]
Details: [Relevant details...]
Limits: [What should AI avoid?...]
```

**CRISP Template:**
```
Context: [Describe your situation...]
Request: [What do you want AI to create...]
Instructions: [How should AI approach this...]
Specifics: [Key details...]
Polish: [Final adjustments...]
```

## Controls

### Keyboard
- `Arrow Left (←)` - Select left door
- `Arrow Right (→)` - Select right door
- `Space / Enter` - Confirm selection
- `Escape (Esc)` - Go back / Close modal
- `M` - Toggle music (future)
- `S` - Toggle SFX (future)

### Mouse/Touch
- Click/tap a door to instantly select it
- Click settings gear (⚙️) to open settings
- Click back button (← BACK) to return to previous question

## Features

### Current Features

#### 🎨 Retro Pixel Aesthetic
- Press Start 2P pixel font
- 8-bit color palette (red, black, cream, yellow)
- Pixel-perfect borders and shadows
- Nostalgic 1980s game feel

#### 🎯 Smart Decision Engine
- Weighted scoring algorithm
- Personalized badge names
- Confidence levels (high/medium/low)
- Social proof percentages

#### 💾 Progress Saving
- LocalStorage persistence
- Resume interrupted sessions
- Track game history
- Save preferences

#### 📱 Responsive Design
- Desktop: Full experience (800x600px)
- Tablet: Scaled layout (700x525px)
- Mobile: Optimized layout with touch controls
- Adapts to screen size automatically

#### ♿ Accessibility
- Keyboard-only navigation
- Reduced motion option
- High contrast mode (future)
- Screen reader support (future)

### Future Features

- 📷 Camera-based head tracking with TensorFlow.js
- 🎵 Chiptune background music and SFX
- 🎬 Advanced pixel art animations (12fps aesthetic)
- 📊 Analytics and usage tracking
- 🔄 Framework comparison view
- 🌐 Offline support with Service Worker

## Development

### Debug Mode

Open browser console (F12) and access:
```javascript
// View current game state
GameState

// Restart the game
Game.restart()

// Clear all saved data
StorageManager.clearAll()

// View game history
StorageManager.loadHistory()

// Skip to result (for testing)
GameState.progress.answers = {
    taskType: 'detailed',
    contextLevel: 'high',
    specificityLevel: 'high'
}
Game.calculateAndShowResult()
```

### Adding New Questions

Edit `scripts/config.js`:
```javascript
QUESTIONS: [
    // Add new question object
    {
        id: 'q4',
        level: '1-4',
        question: "YOUR QUESTION HERE?",
        left: {
            emoji: '📌',
            label: 'LEFT OPTION',
            desc: 'Description',
            value: 'left_value'
        },
        right: {
            emoji: '🎯',
            label: 'RIGHT OPTION',
            desc: 'Description',
            value: 'right_value'
        },
        answerKey: 'newAnswerKey'
    }
]
```

Then update the decision logic in `scripts/decision-logic.js`.

### Customizing Styles

All design tokens are in `styles/variables.css`:
```css
:root {
    --color-red: #E31937;     /* Primary color */
    --color-black: #000000;   /* Text/borders */
    --color-cream: #FFF8DC;   /* Background */
    --font-pixel: 'Press Start 2P', monospace;
    /* ... more variables */
}
```

## Testing

### Manual Testing Checklist

- [ ] Title screen loads correctly
- [ ] Start button works
- [ ] All 3 questions display properly
- [ ] Arrow keys select doors
- [ ] Mouse clicks work
- [ ] Hold-to-select shows progress
- [ ] Back button works (Q2 and Q3)
- [ ] Result screen shows correct framework
- [ ] Stats animate properly
- [ ] Template copy works
- [ ] Restart button works
- [ ] Settings modal opens/closes
- [ ] Volume sliders work
- [ ] Accessibility options work
- [ ] Responsive on mobile
- [ ] LocalStorage saves/loads

### Browser Testing

Test in:
- [ ] Chrome (Windows/Mac)
- [ ] Firefox (Windows/Mac)
- [ ] Safari (Mac/iOS)
- [ ] Edge (Windows)
- [ ] Mobile browsers (Chrome/Safari)

## Deployment

### Static Hosting (Recommended)

Deploy to any static hosting service:

**Vercel:**
```bash
vercel deploy
```

**Netlify:**
```bash
netlify deploy --prod
```

**GitHub Pages:**
1. Push to GitHub repository
2. Enable GitHub Pages in repository settings
3. Set source to main branch

### CDN Requirements

For camera features (future), you'll need:
- HTTPS (required for camera API)
- TensorFlow.js from CDN

## Known Issues

- Audio system is stubbed (no sounds yet)
- Camera features not implemented yet
- Some animations could be smoother
- No analytics tracking yet

## Contributing

This is a product demo/MVP. Future enhancements planned:
1. Camera integration with face tracking
2. Full audio system with chiptune music
3. Advanced animations (confetti, particles, transitions)
4. Analytics and A/B testing
5. Localization support

## License

Copyright © 2025 100School. All rights reserved.

## Credits

- **Design:** Liza (Operations & Delivery Lead)
- **Development:** Claude (Anthropic)
- **Font:** Press Start 2P by CodeMan38
- **Inspiration:** Classic 8-bit games (Super Mario Bros, Legend of Zelda)

---

**🎮 Ready to Play?**

Open `index.html` in your browser and embark on your Framework Quest!

For questions or feedback, open an issue in the repository.
