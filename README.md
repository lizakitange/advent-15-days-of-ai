# 15 Days of AI - Advent Calendar Experience

A holiday-themed, gamified learning experience that delivers AI education through a 15-day advent calendar interface.

## 🎯 Overview

This project creates an interactive advent calendar where each day unlocks a new AI lesson. Users progress through 15 lessons organized into 3 weekly themes:

- **Week 1: Foundations** (Days 1-5)
- **Week 2: Analysis & Automation** (Days 6-10)
- **Week 3: Building & Shipping** (Days 11-15)

## ✨ Features

### Core Functionality
- **Progressive Unlock System**: Lessons unlock daily at midnight ET starting December 1st
- **Three Card States**:
  - 🔒 Locked (future lessons)
  - ⭐ Current (today's lesson with animated highlight)
  - ✓ Completed (finished lessons)
- **Progress Tracking**: Visual progress bar showing X/15 completion
- **Local Storage Persistence**: Your progress is saved between sessions
- **Demo Mode**: Access all lessons by adding `?demo=true` to the URL

### User Experience
- **Lesson Modals**: Click any unlocked day to see:
  - Lesson details and framework
  - "I can" capability statement
  - Expected artifact output
  - AIQ skill tag (Mindset, Usage, or Impact)
- **Smooth Animations**: Pulse effects, modal transitions powered by Framer Motion
- **Celebration**: Special message when all 15 days are completed

## 🚀 Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 11
- **State Management**: React Hooks + localStorage
- **Fonts**:
  - Sora (headings)
  - Edu SA Beginner (decorative/italic)
  - Inter (body text)

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd advent-15-days-of-ai

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Design System

### Colors
- Primary Red: `#FF4438`
- Off-white Background: `#FAFAFA`
- Card Gray (locked): `#F5F5F5`
- Text Gray: `#666666`
- Black: `#000000`

### Typography
- **Headings**: Sora (800/700 weight)
- **Accent/Handwritten**: Edu SA Beginner (italic)
- **Body**: Inter (400/600 weight)

### Card States
- **Locked**: Grayscale, opacity 60%, lock icon
- **Current**: Red border (4px), pulse animation, star icon
- **Completed**: Checkmark icon, full color

## 📂 Project Structure

```
src/
├── components/
│   ├── AdventCalendar.jsx    # Main calendar component
│   ├── DayCard.jsx            # Individual day card
│   ├── Modal.jsx              # Lesson detail modal
│   └── Header.jsx             # Header with progress bar
├── data/
│   └── lessons.js             # Lesson content data
├── utils/
│   └── unlockLogic.js         # Date-based unlock logic
├── App.jsx                    # Root component
├── main.jsx                   # Entry point
└── index.css                  # Global styles with Tailwind
```

## 🔧 Configuration

### Unlock Logic
Lessons unlock based on Eastern Time (ET). The unlock logic in `src/utils/unlockLogic.js` calculates:
- Current day based on start date (Dec 1, 2025)
- Which days should be unlocked
- Completion status from localStorage

### Demo Mode
Add `?demo=true` to the URL to unlock all days for testing/demonstration purposes.

### Customization
To modify the calendar:
1. **Lesson Content**: Edit `src/data/lessons.js`
2. **Start Date**: Update `startDate` in `src/utils/unlockLogic.js`
3. **Colors**: Modify `tailwind.config.js` or use CSS variables
4. **Animations**: Adjust Framer Motion props in components

## 🎯 Key Components

### AdventCalendar
Main orchestrator component that:
- Manages global state (selectedDay, completedDays)
- Renders the calendar grid organized by weeks
- Handles modal open/close
- Shows celebration message on completion

### DayCard
Individual day card that displays:
- Day number
- Lesson title
- Framework badge (if applicable)
- Time estimate (~15 min)
- Status indicators (lock, star, checkmark)
- Appropriate styling based on state

### Modal
Detailed lesson view showing:
- Hero illustration
- Full lesson description
- "I can" statement
- Artifact details
- AIQ badge
- "Start Lesson" CTA
- "Mark as Complete" button

### Header
Top section with:
- 100SCHOOL branding
- Progress counter (X/15)
- Progress bar visualization
- Title and description
- Demo mode banner (if active)

## 📱 Browser Support

- Chrome 90+ (primary)
- Firefox 88+ (secondary)
- Safari 14+ (secondary)
- Edge 90+ (secondary)

**Note**: Desktop-first design. Mobile responsive design is planned for V2.

## 🔐 Data Storage

Uses browser localStorage to persist:
- Completed days array
- Progress state

**V2 Enhancement**: User accounts with Supabase for cross-device sync.

## 🎭 Analytics Events (Ready to Implement)

The codebase is structured to track:
- `page_viewed`: Calendar landing page
- `day_card_clicked`: User interaction with cards
- `modal_opened`: Lesson detail views
- `lesson_started`: CTA clicks
- `day_completed`: Completion tracking
- `share_clicked`: Social sharing (future)

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod --dir=dist
```

### Custom Server
```bash
# Build
npm run build

# Serve the dist/ folder with any static file server
```

## 📈 Success Metrics

Target metrics for the experience:
- **Completion Rate**: >35% of enrolled users
- **Daily Engagement**: >60% active on unlock day
- **Viral Sharing**: >15% share progress
- **B2B Conversion**: 20% of completers to enterprise inquiries

## 🛠️ Development

### Running Locally
```bash
npm run dev
# Access at http://localhost:5173
```

### Building
```bash
npm run build
# Output in dist/
```

### Testing Demo Mode
```bash
# Start dev server
npm run dev

# Open browser to:
http://localhost:5173/?demo=true
```

## 📝 Future Enhancements (V2)

- [ ] User accounts + cross-device sync
- [ ] Mobile responsive design
- [ ] Social sharing with custom graphics
- [ ] Team/cohort mode for enterprise
- [ ] Email reminders on unlock day
- [ ] Completion certificates
- [ ] Streak tracking
- [ ] Public profile pages
- [ ] Live cohort events

## 📄 License

[Add appropriate license]

## 🤝 Contributing

[Add contribution guidelines if applicable]

## 📞 Support

For questions or issues:
- GitHub Issues: [repository-url]/issues
- Email: [support email]

---

**Built with ❤️ by 100School**
