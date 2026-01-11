# Neural Circle Analysis 🎯

A cyberpunk-styled Perfect Circle drawing game with real-time accuracy scoring and dramatic visual effects.

![Neural Circle Analysis](https://img.shields.io/badge/Status-Ready%20for%20Collaboration-00ffff)
![Tech Stack](https://img.shields.io/badge/Tech-HTML%20%7C%20CSS%20%7C%20JavaScript-ff00ff)

## 🚀 Features

- **Real-time Circle Analysis**: Advanced algorithm calculates drawing accuracy in real-time
- **Cyberpunk Aesthetic**: Neon colors, glitch effects, and futuristic HUD interface
- **Dynamic Visual Feedback**: 
  - Perfect scores (95%+) trigger golden screen flashes
  - Poor scores cause screen shake effects
  - Particle systems with neon sparkles
- **Responsive Design**: Works on desktop and mobile devices
- **Touch Support**: Full touch screen compatibility for mobile devices

## 🎮 How to Play

1. **Target Acquisition**: Locate the pulsing magenta target dot
2. **Drawing Protocol**: Click/touch and drag to draw a circle around the target
3. **Analysis Complete**: Get your accuracy percentage with dramatic visual feedback
4. **Iterate**: Use "TRY AGAIN" to improve your neural precision

## 🛠 Tech Stack

- **Frontend**: Vanilla HTML5, CSS3, JavaScript ES6+
- **Canvas API**: For real-time drawing and particle effects
- **Typography**: JetBrains Mono & IBM Plex Mono (Google Fonts)
- **Aesthetic**: Cyberpunk/Retro-Futurism design system

## 📁 Project Structure

```
neural-circle-analysis/
├── index.html          # Main game interface
├── style.css           # Cyberpunk styling & animations
├── script.js           # Game logic & visual effects
└── README.md           # Project documentation
```

## 🔧 Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/[username]/neural-circle-analysis.git
   cd neural-circle-analysis
   ```

2. **Open the game**:
   - Simply open `index.html` in your browser
   - Or use a local server: `python -m http.server 8000`

3. **Start developing**:
   - No build process required
   - Direct file editing with instant feedback

## 🎨 Design System

The game uses a **cyberpunk/retro-futurism** aesthetic with:

- **Primary Colors**: 
  - Neon Cyan (`#00ffff`)
  - Neon Magenta (`#ff00ff`)  
  - Neon Green (`#00ff00`)
- **Typography**: Technical monospace fonts with heavy weights
- **Effects**: Glow, scanlines, glitch, and particle systems
- **Layout**: Sharp angular borders, HUD-style interfaces

## 🤝 Contributing

We're looking for contributors! Areas where you can help:

### 🎯 Game Features
- [ ] Difficulty levels (different target sizes)
- [ ] Leaderboard system with local storage
- [ ] Sound effects and audio feedback
- [ ] Multiple drawing tools/modes
- [ ] Challenge modes (time limits, moving targets)

### 🎨 Visual Enhancements
- [ ] Additional particle effects
- [ ] More cyberpunk animations
- [ ] Theme variations (synthwave, matrix, etc.)
- [ ] Background music integration

### 🔧 Technical Improvements  
- [ ] Performance optimizations
- [ ] Better mobile responsiveness
- [ ] Accessibility improvements
- [ ] PWA (Progressive Web App) features
- [ ] Unit tests for game logic

### 📱 Platform Support
- [ ] Electron app for desktop
- [ ] React Native mobile app
- [ ] Chrome extension version

## 💡 Algorithm Details

The circle accuracy calculation uses:

1. **Best-fit Circle**: Calculates center point as average of all drawing points
2. **Radius Analysis**: Computes average distance from center to all points
3. **Deviation Measurement**: Measures how much each point deviates from ideal radius
4. **Accuracy Scoring**: Converts deviation into percentage accuracy (0-100%)

## 🎯 Scoring Thresholds

- **Perfect** (95%+): Golden effects, screen flash, particle explosion
- **Excellent** (85-94%): Neon green glow effects
- **Good** (70-84%): Standard cyan visual feedback
- **Poor** (<70%): Red warning colors, screen shake

## 📄 License

MIT License - feel free to use this project for learning, modification, or commercial purposes.

## 🙏 Acknowledgments

- Built with [Claude Code](https://claude.ai/code) frontend design skills
- Inspired by viral "Perfect Circle" web games
- Cyberpunk aesthetic following modern design principles

---

**Ready to enhance your neural drawing precision? Start the analysis now!** 🧠⚡